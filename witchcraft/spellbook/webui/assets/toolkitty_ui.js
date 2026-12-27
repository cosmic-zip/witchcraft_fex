(function () {
  "use strict";

  function syncTheme() {
    try {
      const saved = localStorage.getItem("wfex_theme");
      if (saved) document.documentElement.setAttribute("data-theme", saved);
    } catch (e) {}
  }

  syncTheme();
  window.addEventListener("storage", function (ev) {
    if (ev.key === "wfex_theme") syncTheme();
  });

  function readForm(form) {
    const data = {};
    const elements = form.elements;
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      if (!el.name) continue;
      if (el.type === "checkbox") {
        data[el.name] = el.checked;
      } else if (el.type === "radio") {
        if (el.checked) data[el.name] = el.value;
      } else {
        data[el.name] = el.value;
      }
    }
    return data;
  }

  function formatKv(obj) {
    return Object.entries(obj)
      .map(([k, v]) => {
        const val = typeof v === "number" ? Number(v.toFixed(6)) : Array.isArray(v) ? v.join(", ") : String(v);
        return `${k}: ${val}`;
      })
      .join("\n");
  }

  function setOutput(rootEl, text, state) {
    const out = rootEl.querySelector("[data-tk-output]");
    if (!out) return;
    out.textContent = text;
    out.classList.remove("is-valid", "is-invalid");
    if (state === "valid") out.classList.add("is-valid");
    if (state === "invalid") out.classList.add("is-invalid");
  }

  function setCopyNotice(rootEl, msg) {
    const notice = rootEl.querySelector("[data-tk-copy-status]");
    if (!notice) return;
    notice.textContent = msg;
    setTimeout(function () {
      if (notice.textContent === msg) notice.textContent = "";
    }, 1800);
  }

  function copyText(text, rootEl) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        setCopyNotice(rootEl, "[COPIED]");
      }).catch(function () {
        fallbackCopy(text, rootEl);
      });
    } else {
      fallbackCopy(text, rootEl);
    }
  }

  function fallbackCopy(text, rootEl) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      setCopyNotice(rootEl, "[COPIED]");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function renderSymbolGrid(rootEl, category) {
    const grid = rootEl.querySelector("[data-tk-symbols]");
    if (!grid) return;
    const groups = fex_symbol_catalog(category || "all");
    grid.innerHTML = "";
    groups.forEach(function (g) {
      const title = document.createElement("div");
      title.className = "tk-symbol-cat";
      title.textContent = g.cat;
      grid.appendChild(title);

      const wrap = document.createElement("div");
      wrap.className = "tk-symbol-grid";
      g.items.forEach(function (sym) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tk-symbol-btn";
        b.textContent = sym;
        b.addEventListener("click", function () {
          setOutput(rootEl, sym, "valid");
          copyText(sym, rootEl);
        });
        wrap.appendChild(b);
      });
      grid.appendChild(wrap);
    });
  }

  function renderSvgPreview(rootEl, svgStr, w, h) {
    const box = rootEl.querySelector("[data-tk-preview]");
    if (!box) return;
    box.innerHTML = "";
    const img = document.createElement("img");
    img.alt = "preview";
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
    box.appendChild(img);
    box.dataset.lastSvg = svgStr;
    box.dataset.lastW = String(w);
    box.dataset.lastH = String(h);
  }

  function downloadPngFromPreview(rootEl) {
    const box = rootEl.querySelector("[data-tk-preview]");
    if (!box || !box.dataset.lastSvg) return;
    const w = parseInt(box.dataset.lastW, 10) || 400;
    const h = parseInt(box.dataset.lastH, 10) || 300;
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = `toolkitty_${w}x${h}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(box.dataset.lastSvg);
  }

  const HANDLERS = {
    certificate_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      const out = Array.from({ length: count }, () => fex_generate_certificate({ type: f.type, formatted: f.formatted }));
      return { text: out.join("\n") };
    },
    cnh_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_cnh()).join("\n") };
    },
    bank_account_generator: (f) => ({ text: formatKv(fex_generate_bank_account({ bank: f.bank })) }),
    cpf_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_cpf({ state: f.state, formatted: f.formatted })).join("\n") };
    },
    resume_generator: (f) => ({ text: fex_generate_resume(f) }),
    fancy_text_generator: (f) => ({ text: formatKv(fex_generate_fancy_text(f.text)) }),
    nickname_generator: (f) => ({ text: fex_generate_nicknames({ base: f.base, count: f.count }).join("\n") }),
    name_generator: (f) => ({ text: fex_generate_names({ gender: f.gender, count: f.count }).join("\n") }),
    random_number_generator: (f) => ({
      text: fex_generate_random_numbers({
        min: f.min,
        max: f.max,
        count: f.count,
        allow_duplicates: f.allow_duplicates,
        sort: f.sort,
      }).join(", "),
    }),
    pis_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_pis({ formatted: f.formatted })).join("\n") };
    },
    renavam_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_renavam()).join("\n") };
    },
    vehicle_generator: (f) => ({ text: formatKv(fex_generate_vehicle({ format: f.format })) }),
    license_plate_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_license_plate({ format: f.format, formatted: f.formatted })).join("\n") };
    },
    symbols_to_copy: (f, rootEl) => {
      renderSymbolGrid(rootEl, f.category);
      return { text: "Click any symbol to copy." };
    },
    cnpj_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_cnpj({ formatted: f.formatted })).join("\n") };
    },
    cep_generator: (f) => ({ text: formatKv(fex_generate_cep({ state: f.state, formatted: f.formatted })) }),
    rg_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_rg({ formatted: f.formatted })).join("\n") };
    },
    state_registration_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_state_registration(f.state, { formatted: f.formatted })).join("\n") };
    },
    voter_id_generator: (f) => {
      const count = Math.max(1, Math.min(50, parseInt(f.count, 10) || 1));
      return { text: Array.from({ length: count }, () => fex_generate_voter_id({ state: f.state, formatted: f.formatted })).join("\n") };
    },
    credit_card_generator: (f) => ({ text: formatKv(fex_generate_credit_card({ brand: f.brand, formatted: f.formatted })) }),
    person_generator: (f) => ({ text: formatKv(fex_generate_person({ gender: f.gender, state: f.state })) }),
    company_generator: (f) => ({ text: formatKv(fex_generate_company({ state: f.state })) }),
    image_generator: (f, rootEl) => {
      const svg = fex_generate_svg_image({
        width: f.width,
        height: f.height,
        bg_color: f.bg_color,
        text_color: f.text_color,
        text: f.text,
      });
      renderSvgPreview(rootEl, svg, f.width || 400, f.height || 300);
      return { text: svg };
    },
    lorem_ipsum_generator: (f) => ({ text: fex_generate_lorem_ipsum({ unit: f.unit, count: f.count }) }),
    password_generator: (f) => ({
      text: fex_generate_password({
        length: f.length,
        count: f.count,
        uppercase: f.uppercase,
        lowercase: f.lowercase,
        numbers: f.numbers,
        symbols: f.symbols,
      }).join("\n"),
    }),
    number_drawer: (f) => {
      if (f.mode === "list") {
        return { text: fex_draw_list(f.list, f.count).join("\n") };
      }
      return {
        text: fex_draw_numbers({
          min: f.min,
          max: f.max,
          count: f.count,
          allow_duplicates: f.allow_duplicates,
          sort: f.sort,
        }).join(", "),
      };
    },

    credit_card_validator: (f) => {
      const res = fex_validate_credit_card(f.value);
      return { text: `${res.valid ? "VALID" : "INVALID"} | brand: ${res.brand}`, state: res.valid ? "valid" : "invalid" };
    },
    bank_account_validator: (f) => {
      const res = fex_validate_bank_account({ bank: f.bank, branch: f.branch, account: f.account, operation: f.operation });
      return { text: `${res.valid ? "VALID" : "INVALID"}\n${formatKv(res)}`, state: res.valid ? "valid" : "invalid" };
    },
    certificate_validator: (f) => {
      const ok = fex_validate_certificate(f.value);
      return { text: ok ? "VALID CERTIFICATE" : "INVALID CERTIFICATE", state: ok ? "valid" : "invalid" };
    },
    cnh_validator: (f) => {
      const ok = fex_validate_cnh(f.value);
      return { text: ok ? "VALID CNH" : "INVALID CNH", state: ok ? "valid" : "invalid" };
    },
    cnpj_validator: (f) => {
      const ok = fex_validate_cnpj(f.value);
      return { text: ok ? "VALID CNPJ" : "INVALID CNPJ", state: ok ? "valid" : "invalid" };
    },
    cpf_validator: (f) => {
      const ok = fex_validate_cpf(f.value);
      return { text: ok ? "VALID CPF" : "INVALID CPF", state: ok ? "valid" : "invalid" };
    },
    pis_validator: (f) => {
      const ok = fex_validate_pis(f.value);
      return { text: ok ? "VALID PIS/PASEP" : "INVALID PIS/PASEP", state: ok ? "valid" : "invalid" };
    },
    renavam_validator: (f) => {
      const ok = fex_validate_renavam(f.value);
      return { text: ok ? "VALID RENAVAM" : "INVALID RENAVAM", state: ok ? "valid" : "invalid" };
    },
    rg_validator: (f) => {
      const ok = fex_validate_rg(f.value);
      return { text: ok ? "VALID RG" : "INVALID RG", state: ok ? "valid" : "invalid" };
    },
    voter_id_validator: (f) => {
      const ok = fex_validate_voter_id(f.value);
      return { text: ok ? "VALID VOTER ID" : "INVALID VOTER ID", state: ok ? "valid" : "invalid" };
    },
    state_registration_validator: (f) => {
      const ok = fex_validate_state_registration(f.value, f.state);
      return { text: ok ? `VALID IE (${f.state})` : `INVALID IE (${f.state})`, state: ok ? "valid" : "invalid" };
    },

    spell_checker: (f) => {
      const res = fex_spell_checker(f.text);
      const sug = res.suggestions.length
        ? "\n\nSUGGESTIONS:\n" + res.suggestions.map((s) => `${s.original} -> ${s.suggestions.join(", ")}`).join("\n")
        : "\n\nNo additional suggestions.";
      return { text: res.corrected_text + sug };
    },
    alphabetical_order: (f) => ({
      text: fex_alphabetical_order(f.text, {
        order: f.order,
        separator: f.separator,
        remove_duplicates: f.remove_duplicates,
        case_sensitive: f.case_sensitive,
      }),
    }),
    character_counter: (f) => ({ text: formatKv(fex_character_counter(f.text)) }),
    word_occurrence_counter: (f) => {
      const res = fex_word_occurrence_counter(f.text, f.word, { case_sensitive: f.case_sensitive });
      const top = res.ranking.map((r) => `${r.word}: ${r.count}`).join("\n");
      return {
        text: `occurrences("${res.word}"): ${res.occurrences}\ntotal_words: ${res.total_words}\n\nTOP WORDS:\n${top}`,
      };
    },
    text_to_html: (f) => ({
      text: fex_text_to_html(f.text, { mode: f.mode, wrap_paragraphs: f.wrap_paragraphs }),
    }),
    cut_text: (f) => ({
      text: fex_cut_text(f.text, { start: f.start, end: f.end, per_line: f.per_line }),
    }),
    split_string: (f) => {
      const arr = fex_split_string(f.text, {
        mode: f.mode,
        delimiter: f.delimiter,
        size: f.size,
        trim: f.trim,
      });
      return { text: arr.map((item, i) => `[${i}] ${item}`).join("\n") };
    },
    character_info: (f) => {
      const rows = fex_character_info(f.text);
      return {
        text: rows.map((r) => `'${r.char}' | dec=${r.decimal} | ${r.unicode} | bin=${r.binary} | html=${r.html_entity}`).join("\n"),
      };
    },
    reverse_text: (f) => ({ text: fex_reverse_text(f.text, f.mode) }),
    custom_letters: (f) => {
      const res = fex_custom_letters(f.text, f.style);
      return { text: typeof res === "string" ? res : formatKv(res) };
    },
    case_converter: (f) => ({ text: fex_case_converter(f.text, f.mode) }),
    number_to_words: (f) => ({ text: fex_number_to_words(f.value, f.currency) }),
    remove_accents: (f) => ({ text: fex_remove_accents(f.text) }),
    newline_replacer: (f) => ({
      text: fex_replace_newlines(f.text, { replacement: f.replacement, blank_only: f.blank_only }),
    }),

    roman_numerals: (f) => {
      if (f.mode === "roman_to_arabic") {
        return { text: String(fex_roman_to_arabic(f.value)) };
      }
      return { text: fex_arabic_to_roman(f.value) };
    },
    prime_factorization: (f) => ({ text: formatKv(fex_prime_factorization(f.number)) }),
    gcd: (f) => ({ text: `GCD = ${fex_gcd(f.numbers)}` }),
    lcm: (f) => ({ text: `LCM = ${fex_lcm(f.numbers)}` }),
    percentage: (f) => ({ text: `Result = ${fex_percentage(f.mode, f.a, f.b)}` }),
    rule_of_three: (f) => ({ text: `X = ${fex_rule_of_three(f.a, f.b, f.c, f.inverse)}` }),
    division_remainder: (f) => ({ text: formatKv(fex_division_remainder(f.dividend, f.divisor)) }),

    area_circle: (f) => ({ text: formatKv(fex_area_circle(f.radius)) }),
    area_square: (f) => ({ text: formatKv(fex_area_square(f.side)) }),
    area_rectangle: (f) => ({ text: formatKv(fex_area_rectangle(f.base, f.height)) }),
    area_triangle: (f) => ({ text: formatKv(fex_area_triangle({ mode: f.mode, base: f.base, height: f.height, a: f.a, b: f.b, c: f.c })) }),
    area_pentagon: (f) => ({ text: formatKv(fex_area_pentagon(f.side, f.apothem)) }),
    area_hexagon: (f) => ({ text: formatKv(fex_area_hexagon(f.side)) }),
    area_regular_polygon: (f) => ({ text: formatKv(fex_area_regular_polygon(f.sides, f.side_length)) }),
    area_rhombus: (f) => ({ text: formatKv(fex_area_rhombus(f.major_diagonal, f.minor_diagonal)) }),
    area_trapezoid: (f) => ({ text: formatKv(fex_area_trapezoid(f.major_base, f.minor_base, f.height)) }),
    area_parallelogram: (f) => ({ text: formatKv(fex_area_parallelogram(f.base, f.height)) }),
    area_ellipse: (f) => ({ text: formatKv(fex_area_ellipse(f.a, f.b)) }),
    area_annulus: (f) => ({ text: formatKv(fex_area_annulus(f.outer_radius, f.inner_radius)) }),
    area_circular_sector: (f) => ({ text: formatKv(fex_area_circular_sector(f.radius, f.angle, f.unit)) }),

    days_between_dates: (f) => ({ text: formatKv(fex_days_between_dates(f.date1, f.date2)) }),
    add_days_to_date: (f) => ({
      text: formatKv(fex_add_days_to_date(f.date, { days: f.days, weeks: f.weeks, months: f.months, years: f.years, business_only: f.business_only })),
    }),
    subtract_days_from_date: (f) => ({
      text: formatKv(fex_subtract_days_from_date(f.date, { days: f.days, weeks: f.weeks, months: f.months, years: f.years, business_only: f.business_only })),
    }),
  };

  function runTool(rootEl) {
    const slug = rootEl.dataset.tkTool;
    const fn = HANDLERS[slug];
    if (!fn) return;
    const form = rootEl.querySelector("form");
    const values = form ? readForm(form) : {};
    try {
      const res = fn(values, rootEl);
      setOutput(rootEl, res.text, res.state || "");
    } catch (err) {
      setOutput(rootEl, "ERROR: " + (err && err.message ? err.message : String(err)), "invalid");
    }
  }

  function initActiveTool(container) {
    const toolEl = container.querySelector("[data-tk-tool]");
    if (!toolEl) return;
    if (toolEl.dataset.tkTool === "symbols_to_copy") {
      renderSymbolGrid(toolEl, "all");
    } else if (toolEl.dataset.tkTool === "image_generator") {
      runTool(toolEl);
    }
  }

  document.addEventListener("submit", function (ev) {
    const form = ev.target && ev.target.closest && ev.target.closest("[data-tk-tool] form");
    if (!form) return;
    ev.preventDefault();
    runTool(form.closest("[data-tk-tool]"));
  });

  document.addEventListener("click", function (ev) {
    if (!ev.target || !ev.target.closest) return;

    const submitBtn = ev.target.closest('[data-tk-tool] form button[type="submit"]');
    if (submitBtn) {
      ev.preventDefault();
      runTool(submitBtn.closest("[data-tk-tool]"));
      return;
    }

    const groupBtn = ev.target.closest(".tk-group-btn");
    if (groupBtn) {
      const list = groupBtn.nextElementSibling;
      if (list && list.classList.contains("tk-group-list")) {
        list.classList.toggle("is-open");
      }
      return;
    }

    const navBtn = ev.target.closest(".tk-nav-btn");
    if (navBtn) {
      document.querySelectorAll(".tk-nav-btn.is-active").forEach(function (b) {
        b.classList.remove("is-active");
      });
      navBtn.classList.add("is-active");
      return;
    }

    const copyBtn = ev.target.closest("[data-tk-copy]");
    if (copyBtn) {
      const rootEl = copyBtn.closest("[data-tk-tool]");
      const out = rootEl && rootEl.querySelector("[data-tk-output]");
      if (out) copyText(out.textContent, rootEl);
      return;
    }

    const dlSvgBtn = ev.target.closest("[data-tk-download-svg]");
    if (dlSvgBtn) {
      const rootEl = dlSvgBtn.closest("[data-tk-tool]");
      const box = rootEl && rootEl.querySelector("[data-tk-preview]");
      if (box && box.dataset.lastSvg) {
        downloadFile("toolkitty_image.svg", box.dataset.lastSvg, "image/svg+xml;charset=utf-8");
      }
      return;
    }

    const dlPngBtn = ev.target.closest("[data-tk-download-png]");
    if (dlPngBtn) {
      const rootEl = dlPngBtn.closest("[data-tk-tool]");
      if (rootEl) downloadPngFromPreview(rootEl);
      return;
    }

    const dlTxtBtn = ev.target.closest("[data-tk-download-txt]");
    if (dlTxtBtn) {
      const rootEl = dlTxtBtn.closest("[data-tk-tool]");
      const out = rootEl && rootEl.querySelector("[data-tk-output]");
      if (out && out.textContent) {
        const name = (rootEl.dataset.tkTool || "output") + ".txt";
        downloadFile(name, out.textContent, "text/plain;charset=utf-8");
      }
      return;
    }
  });

  document.addEventListener("input", function (ev) {
    if (ev.target.id !== "tk-search") return;
    const q = ev.target.value.trim().toLowerCase();
    const groups = document.querySelectorAll(".tk-group");
    groups.forEach(function (grp) {
      const list = grp.querySelector(".tk-group-list");
      const btns = grp.querySelectorAll(".tk-nav-btn");
      let matches = 0;
      btns.forEach(function (b) {
        const ok = !q || b.textContent.toLowerCase().includes(q);
        b.classList.toggle("is-hidden", !ok);
        if (ok) matches++;
      });
      if (q && matches > 0) list.classList.add("is-open");
      grp.classList.toggle("is-hidden", Boolean(q && matches === 0));
    });
  });

  document.addEventListener("change", function (ev) {
    const sel = ev.target.closest("[data-tk-symbol-cat]");
    if (sel) {
      const rootEl = sel.closest("[data-tk-tool]");
      if (rootEl) renderSymbolGrid(rootEl, sel.value);
    }
  });

  document.addEventListener("htmx:afterSwap", function (ev) {
    const target = (ev.detail && ev.detail.target) || ev.target;
    if (target && target.id === "tk-main") {
      initActiveTool(target);
    }
  });

  window.tkHandlers = HANDLERS;
})();
