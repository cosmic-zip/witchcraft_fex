use std::env;
use std::fs::{self, File};
use std::io::{self, BufRead, BufReader, Write};
use std::path::{Path, PathBuf};
use std::process;

fn read_file_lines(path: &Path, keyword: &str, out: &mut impl Write) -> io::Result<usize> {
    let file = File::open(path)?;
    let mut matches = 0;
    for line in BufReader::new(file).lines() {
        let line = line?;
        if line.contains(keyword) {
            writeln!(out, "{line}")?;
            matches += 1;
        }
    }
    Ok(matches)
}

fn parse_datasource_urls(json_text: &str) -> Vec<String> {
    let mut urls = Vec::new();
    let needle = "\"url\"";
    let mut rest = json_text;

    while let Some(pos) = rest.find(needle) {
        rest = &rest[pos + needle.len()..];
        let Some(colon) = rest.find(':') else { break };
        rest = rest[colon + 1..].trim_start();
        if let Some(after_open) = rest.strip_prefix('"') {
            if let Some(end_quote) = after_open.find('"') {
                urls.push(after_open[..end_quote].to_string());
                rest = &after_open[end_quote + 1..];
            }
        }
    }
    urls
}

fn load_datasources(sources_path: &Path, dataroot: &Path) -> io::Result<Vec<PathBuf>> {
    let content = fs::read_to_string(sources_path)?;
    Ok(parse_datasource_urls(&content)
        .into_iter()
        .map(|rel| dataroot.join(rel))
        .collect())
}

fn resolve_datasource(name: &str, datasources: &[PathBuf], dataroot: &Path) -> Option<PathBuf> {
    if let Some(found) = datasources.iter().find(|p| {
        p.file_stem().and_then(|s| s.to_str()) == Some(name)
            || p.file_name().and_then(|s| s.to_str()) == Some(name)
            || p.to_string_lossy().ends_with(name)
    }) {
        return Some(found.clone());
    }

    let candidate = dataroot.join(name);
    if candidate.exists() {
        return Some(candidate);
    }
    let direct = PathBuf::from(name);
    if direct.exists() {
        return Some(direct);
    }
    None
}

fn run(args: &[String], dataroot: &Path, out: &mut impl Write) -> io::Result<()> {
    let datasource = args.get(1).map(String::as_str).unwrap_or("");
    let keyword = args.get(2).map(String::as_str).unwrap_or("");

    if datasource.is_empty() || keyword.is_empty() {
        return Err(io::Error::new(
            io::ErrorKind::InvalidInput,
            "usage: eye_of_god <datasource|all> <keyword>",
        ));
    }

    let sources_path = dataroot.join("osint/osint_sources.json");
    let datasources = load_datasources(&sources_path, dataroot)?;

    if datasource == "all" {
        for ds in &datasources {
            if let Err(err) = read_file_lines(ds, keyword, out) {
                eprintln!("warning: {}: {err}", ds.display());
            }
        }
        return Ok(());
    }

    match resolve_datasource(datasource, &datasources, dataroot) {
        Some(path) => {
            read_file_lines(&path, keyword, out)?;
            Ok(())
        }
        None => Err(io::Error::new(
            io::ErrorKind::NotFound,
            format!("datasource not found: {datasource}"),
        )),
    }
}

fn main() {
    let dataroot_str = env::var("NT_DATAROOT").unwrap_or_else(|_| "spellbook".to_string());
    let dataroot = Path::new(&dataroot_str);
    let args: Vec<String> = env::args().collect();
    let mut stdout = io::stdout().lock();

    if let Err(err) = run(&args, dataroot, &mut stdout) {
        eprintln!("error: {err}");
        process::exit(1);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn temp_dir(name: &str) -> PathBuf {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_nanos();
        let dir = env::temp_dir().join(format!("eog_test_{name}_{nanos}"));
        fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn parses_urls_with_trailing_commas() {
        let sample = r#"{
            "index": [
                {
                    "url": "osint/everyone/profiler.json",
                    "category": "general.search engine",
                },
                {
                    "url": "osint/everyone/dda.json",
                },
            ]
        }"#;
        assert_eq!(
            parse_datasource_urls(sample),
            vec![
                "osint/everyone/profiler.json".to_string(),
                "osint/everyone/dda.json".to_string(),
            ]
        );
    }

    #[test]
    fn searches_matching_lines_by_datasource_stem_and_all() {
        let root = temp_dir("search");
        let everyone = root.join("osint/everyone");
        fs::create_dir_all(&everyone).unwrap();
        fs::write(
            root.join("osint/osint_sources.json"),
            r#"{"index":[{"url":"osint/everyone/profiler.json",}]}"#,
        )
        .unwrap();
        fs::write(
            everyone.join("profiler.json"),
            "alice@example.com\nbob@test.org\nalice.admin@example.com\n",
        )
        .unwrap();

        let mut buf = Vec::new();
        let args = vec!["eye_of_god".into(), "profiler".into(), "alice".into()];
        run(&args, &root, &mut buf).unwrap();
        assert_eq!(
            String::from_utf8(buf).unwrap(),
            "alice@example.com\nalice.admin@example.com\n"
        );

        let mut all_buf = Vec::new();
        let all_args = vec!["eye_of_god".into(), "all".into(), "bob".into()];
        run(&all_args, &root, &mut all_buf).unwrap();
        assert_eq!(String::from_utf8(all_buf).unwrap(), "bob@test.org\n");

        fs::remove_dir_all(&root).unwrap();
    }
}


#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn temp_dir(name: &str) -> PathBuf {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_nanos();
        let dir = env::temp_dir().join(format!("eog_test_{name}_{nanos}"));
        fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn parses_urls_with_trailing_commas() {
        let sample = r#"{
            "index": [
                {
                    "url": "osint/everyone/profiler.json",
                    "category": "general.search engine",
                },
                {
                    "url": "osint/everyone/dda.json",
                },
            ]
        }"#;
        assert_eq!(
            parse_datasource_urls(sample),
            vec![
                "osint/everyone/profiler.json".to_string(),
                "osint/everyone/dda.json".to_string(),
            ]
        );
    }

    #[test]
    fn searches_matching_lines_by_datasource_stem_and_all() {
        let root = temp_dir("search");
        let everyone = root.join("osint/everyone");
        fs::create_dir_all(&everyone).unwrap();
        fs::write(
            root.join("osint/osint_sources.json"),
            r#"{"index":[{"url":"osint/everyone/profiler.json",}]}"#,
        )
        .unwrap();
        fs::write(
            everyone.join("profiler.json"),
            "alice@example.com\nbob@test.org\nalice.admin@example.com\n",
        )
        .unwrap();

        let mut buf = Vec::new();
        let args = vec!["eye_of_god".into(), "profiler".into(), "alice".into()];
        run(&args, &root, &mut buf).unwrap();
        assert_eq!(
            String::from_utf8(buf).unwrap(),
            "alice@example.com\nalice.admin@example.com\n"
        );

        let mut all_buf = Vec::new();
        let all_args = vec!["eye_of_god".into(), "all".into(), "bob".into()];
        run(&all_args, &root, &mut all_buf).unwrap();
        assert_eq!(String::from_utf8(all_buf).unwrap(), "bob@test.org\n");

        fs::remove_dir_all(&root).unwrap();
    }
}