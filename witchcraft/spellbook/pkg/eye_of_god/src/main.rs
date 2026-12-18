use std::{
    fs::File,
    io::{self, BufRead, BufReader},
}

fn read_file_lines(path::&str, keyword::&str) -> io::Result<()> {
    let file = File::open(path)?;
    for line in BufRead::new(file).lines() {
        let exists: bool = line.contains(keyword)
        if exists == true {
            println!(line);
        }
    }

}