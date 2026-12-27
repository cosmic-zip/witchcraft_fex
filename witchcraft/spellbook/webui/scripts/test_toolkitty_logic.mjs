import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const fex = require("../assets/toolkitty_logic.js");

function approx(actual, expected, eps = 1e-6) {
  assert.ok(Math.abs(actual - expected) <= eps, `expected ${expected}, got ${actual}`);
}

test("CPF generator and validator (100x round-trip, states, invalid cases)", () => {
  for (let i = 0; i < 100; i++) {
    const cpf = fex.fex_generate_cpf({ formatted: i % 2 === 0 });
    assert.equal(fex.fex_validate_cpf(cpf), true, `invalid generated CPF: ${cpf}`);
  }
  const spCpf = fex.fex_generate_cpf({ state: "SP", formatted: false });
  assert.equal(spCpf[8], "8");
  assert.equal(fex.fex_validate_cpf("111.111.111-11"), false);
  assert.equal(fex.fex_validate_cpf("123.456.789-00"), false);
  assert.equal(fex.fex_validate_cpf("123"), false);
});

test("CNPJ generator and validator (50x round-trip and invalid cases)", () => {
  for (let i = 0; i < 50; i++) {
    const cnpj = fex.fex_generate_cnpj({ formatted: i % 2 === 0 });
    assert.equal(fex.fex_validate_cnpj(cnpj), true, `invalid CNPJ: ${cnpj}`);
  }
  assert.equal(fex.fex_validate_cnpj("00.000.000/0000-00"), false);
  assert.equal(fex.fex_validate_cnpj("11.222.333/0001-99"), false);
});

test("RG generator and validator (50x round-trip and invalid cases)", () => {
  for (let i = 0; i < 50; i++) {
    const rg = fex.fex_generate_rg({ formatted: i % 2 === 0 });
    assert.equal(fex.fex_validate_rg(rg), true, `invalid RG: ${rg}`);
  }
  assert.equal(fex.fex_validate_rg("00.000.000-0"), false);
  assert.equal(fex.fex_validate_rg("1234"), false);
});

test("CNH generator and validator (50x round-trip and invalid cases)", () => {
  for (let i = 0; i < 50; i++) {
    const cnh = fex.fex_generate_cnh();
    assert.equal(cnh.length, 11);
    assert.equal(fex.fex_validate_cnh(cnh), true, `invalid CNH: ${cnh}`);
  }
  assert.equal(fex.fex_validate_cnh("11111111111"), false);
  assert.equal(fex.fex_validate_cnh("12345678901"), false);
});

test("PIS/PASEP generator and validator (50x round-trip and invalid cases)", () => {
  for (let i = 0; i < 50; i++) {
    const pis = fex.fex_generate_pis({ formatted: i % 2 === 0 });
    assert.equal(fex.fex_validate_pis(pis), true, `invalid PIS: ${pis}`);
  }
  assert.equal(fex.fex_validate_pis("111.11111.11-1"), false);
});

test("RENAVAM generator and validator (50x round-trip and 9-digit padding)", () => {
  for (let i = 0; i < 50; i++) {
    const r = fex.fex_generate_renavam();
    assert.equal(r.length, 11);
    assert.equal(fex.fex_validate_renavam(r), true, `invalid RENAVAM: ${r}`);
  }
  assert.equal(fex.fex_validate_renavam("639884962"), true);
  assert.equal(fex.fex_validate_renavam("00000000000"), false);
});

test("Voter ID generator and validator across states including SP/MG", () => {
  for (const state of ["SP", "MG", "RJ", "RS", "BA", "DF", "ZZ"]) {
    for (let i = 0; i < 10; i++) {
      const vid = fex.fex_generate_voter_id({ state, formatted: i % 2 === 0 });
      assert.equal(fex.fex_validate_voter_id(vid), true, `invalid Voter ID (${state}): ${vid}`);
    }
  }
  assert.equal(fex.fex_validate_voter_id("000000000000"), false);
  assert.equal(fex.fex_validate_voter_id("123456789900"), false);
});

test("CNJ 32-digit Certificate generator and validator", () => {
  for (const type of ["birth", "marriage", "death"]) {
    for (let i = 0; i < 15; i++) {
      const cert = fex.fex_generate_certificate({ type, formatted: i % 2 === 0 });
      assert.equal(fex.fex_validate_certificate(cert), true, `invalid certificate (${type}): ${cert}`);
    }
  }
  assert.equal(fex.fex_validate_certificate("0".repeat(32)), false);
});

test("State Registration (IE) generator and validator across multiple states", () => {
  for (const state of ["SP", "RJ", "MG", "RS", "PR", "DF", "PE", "BA", "SC", "CE", "GO"]) {
    for (let i = 0; i < 10; i++) {
      const ie = fex.fex_generate_state_registration(state, { formatted: i % 2 === 0 });
      assert.equal(fex.fex_validate_state_registration(ie, state), true, `invalid IE (${state}): ${ie}`);
    }
  }
  assert.equal(fex.fex_validate_state_registration("000000000000", "SP"), false);
});

test("Bank Account generator and validator across all 5 supported banks", () => {
  for (const bank of ["001", "237", "341", "104", "033"]) {
    for (let i = 0; i < 15; i++) {
      const acc = fex.fex_generate_bank_account({ bank });
      const res = fex.fex_validate_bank_account({
        bank: acc.bank_code,
        branch: acc.branch,
        account: acc.account,
        operation: acc.operation,
      });
      assert.equal(res.valid, true, `invalid bank account (${bank}): ${JSON.stringify(acc)}`);
    }
  }
  assert.equal(fex.fex_validate_bank_account({ bank: "999", branch: "0001", account: "1234-5" }).valid, false);
});

test("Credit Card Luhn generator and validator for all brands", () => {
  for (const brand of ["visa", "mastercard", "amex", "elo", "hipercard", "discover"]) {
    const card = fex.fex_generate_credit_card({ brand, formatted: true });
    const res = fex.fex_validate_credit_card(card.number);
    assert.equal(res.valid, true, `invalid card (${brand}): ${card.number}`);
    assert.equal(res.brand, card.brand);
  }
  assert.equal(fex.fex_validate_credit_card("4111 1111 1111 1112").valid, false);
});

test("License Plate, Vehicle, CEP, Name, Person, Company, Resume", () => {
  assert.match(fex.fex_generate_license_plate({ format: "mercosul" }), /^[A-Z]{3}\d[A-Z]\d{2}$/);
  assert.match(fex.fex_generate_license_plate({ format: "legacy", formatted: true }), /^[A-Z]{3}-\d{4}$/);

  const v = fex.fex_generate_vehicle();
  assert.equal(fex.fex_validate_renavam(v.renavam), true);
  assert.equal(v.vin.length, 17);

  const cep = fex.fex_generate_cep({ state: "SP" });
  assert.match(cep.cep, /^\d{5}-\d{3}$/);
  assert.equal(cep.state, "SP");

  const names = fex.fex_generate_names({ count: 5, gender: "f" });
  assert.equal(names.length, 5);

  const person = fex.fex_generate_person({ state: "RJ" });
  assert.equal(fex.fex_validate_cpf(person.cpf), true);
  assert.equal(fex.fex_validate_rg(person.rg), true);
  assert.equal(person.state, "RJ");

  const company = fex.fex_generate_company({ state: "MG" });
  assert.equal(fex.fex_validate_cnpj(company.cnpj), true);
  assert.equal(fex.fex_validate_state_registration(company.state_registration, "MG"), true);

  const resume = fex.fex_generate_resume({ name: "Alice Carter", role: "Security Engineer", skills: "Linux, Python" });
  assert.ok(resume.includes("ALICE CARTER"));
  assert.ok(resume.includes("SKILLS"));
});

test("Fancy Text, Custom Letters, Nicknames, Random Numbers, Drawer, Symbols, Image, Lorem, Password", () => {
  const fancy = fex.fex_generate_fancy_text("ToolKitty");
  assert.ok(fancy.bold.length > 0 && fancy.upside_down.length > 0);
  assert.equal(fex.fex_custom_letters("abc", "leet"), "4bc");

  assert.equal(fex.fex_generate_nicknames({ base: "witch", count: 7 }).length, 7);

  const uniq = fex.fex_generate_random_numbers({ min: 1, max: 10, count: 10, allow_duplicates: false, sort: true });
  assert.deepEqual(uniq, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  assert.equal(fex.fex_draw_numbers({ min: 1, max: 60, count: 6 }).length, 6);
  assert.equal(fex.fex_draw_list("alpha\nbeta\ngamma", 2).length, 2);

  assert.ok(fex.fex_symbol_catalog("all").length >= 6);
  assert.equal(fex.fex_symbol_catalog("math").length, 1);

  const svg = fex.fex_generate_svg_image({ width: 320, height: 180, text: "FEX" });
  assert.ok(svg.startsWith("<svg") && svg.includes("FEX"));

  assert.equal(fex.fex_generate_lorem_ipsum({ unit: "words", count: 12 }).split(" ").length, 12);
  const pws = fex.fex_generate_password({ length: 20, count: 4 });
  assert.equal(pws.length, 4);
  assert.equal(pws[0].length, 20);
});

test("String tools (all 14 functions)", () => {
  const spell = fex.fex_spell_checker("teh systm has a probelm");
  assert.ok(spell.corrected_text.includes("the") && spell.corrected_text.includes("system") && spell.corrected_text.includes("problem"));

  assert.equal(fex.fex_alphabetical_order("zebra\napple\napple\nbanana", { remove_duplicates: true }), "apple\nbanana\nzebra");

  const cnt = fex.fex_character_counter("Hello world\nline 2");
  assert.equal(cnt.words, 4);
  assert.equal(cnt.lines, 2);

  const occ = fex.fex_word_occurrence_counter("test test foo TEST", "test");
  assert.equal(occ.occurrences, 3);

  const html = fex.fex_text_to_html("Hello <world>", { mode: "text_to_html" });
  assert.equal(html, "<p>Hello &lt;world&gt;</p>");
  assert.equal(fex.fex_text_to_html(html, { mode: "html_to_text" }), "Hello <world>");

  assert.equal(fex.fex_cut_text("abcdef", { start: 1, end: 4 }), "bcd");
  assert.deepEqual(fex.fex_split_string("a, b, c", { delimiter: ",", trim: true }), ["a", "b", "c"]);
  assert.deepEqual(fex.fex_split_string("abcdef", { mode: "chunk", size: 2 }), ["ab", "cd", "ef"]);

  const info = fex.fex_character_info("A");
  assert.equal(info[0].decimal, 65);
  assert.equal(info[0].unicode, "U+0041");

  assert.equal(fex.fex_reverse_text("abcd", "characters"), "dcba");
  assert.equal(fex.fex_reverse_text("one two three", "words"), "three two one");
  assert.equal(fex.fex_case_converter("hello world", "title"), "Hello World");
  assert.equal(fex.fex_case_converter("Hello World Test", "snake"), "hello_world_test");
  assert.equal(fex.fex_case_converter("Hello World Test", "camel"), "helloWorldTest");

  assert.equal(fex.fex_number_to_words(0), "zero");
  assert.equal(fex.fex_number_to_words(1234), "one thousand two hundred thirty-four");
  assert.equal(fex.fex_number_to_words("12.50", true), "twelve dollars and fifty cents");

  assert.equal(fex.fex_remove_accents("café résumé naïve"), "cafe resume naive");
  assert.equal(fex.fex_replace_newlines("a\nb\nc", { replacement: "," }), "a,b,c");
});

test("Math calculators (all 7 calculators)", () => {
  assert.equal(fex.fex_arabic_to_roman(2026), "MMXXVI");
  assert.equal(fex.fex_roman_to_arabic("MMXXVI"), 2026);
  assert.throws(() => fex.fex_roman_to_arabic("IIII"));

  const fac = fex.fex_prime_factorization(360);
  assert.equal(fac.expression, "2^3 x 3^2 x 5");
  assert.equal(fac.prime, false);
  assert.equal(fex.fex_prime_factorization(17).prime, true);

  assert.equal(fex.fex_gcd("24, 36, 60"), 12);
  assert.equal(fex.fex_lcm("4, 6, 8"), 24);

  assert.equal(fex.fex_percentage("part", 25, 200), 50);
  assert.equal(fex.fex_percentage("ratio", 50, 200), 25);
  assert.equal(fex.fex_percentage("increase", 100, 15), 115);
  assert.equal(fex.fex_percentage("decrease", 100, 20), 80);
  assert.equal(fex.fex_percentage("change", 50, 75), 50);

  assert.equal(fex.fex_rule_of_three(2, 10, 5, false), 25);
  assert.equal(fex.fex_rule_of_three(4, 6, 8, true), 3);

  const rem = fex.fex_division_remainder(17, 5);
  assert.equal(rem.integer_quotient, 3);
  assert.equal(rem.remainder, 2);
});

test("Area calculators (all 13 geometric shapes)", () => {
  approx(fex.fex_area_circle(10).area, Math.PI * 100);
  assert.equal(fex.fex_area_square(5).area, 25);
  assert.equal(fex.fex_area_rectangle(4, 6).area, 24);
  assert.equal(fex.fex_area_triangle({ base: 10, height: 5 }).area, 25);
  approx(fex.fex_area_triangle({ mode: "heron", a: 3, b: 4, c: 5 }).area, 6);
  approx(fex.fex_area_pentagon(6).area, (5 * 36) / (4 * Math.tan(Math.PI / 5)));
  approx(fex.fex_area_hexagon(4).area, (3 * Math.sqrt(3) * 16) / 2);
  approx(fex.fex_area_regular_polygon(4, 5).area, 25);
  assert.equal(fex.fex_area_rhombus(10, 6).area, 30);
  assert.equal(fex.fex_area_trapezoid(10, 6, 4).area, 32);
  assert.equal(fex.fex_area_parallelogram(8, 3).area, 24);
  approx(fex.fex_area_ellipse(5, 3).area, Math.PI * 15);
  approx(fex.fex_area_annulus(5, 3).area, Math.PI * 16);
  approx(fex.fex_area_circular_sector(10, 90, "degrees").area, Math.PI * 25);
});

test("Date and time calculators (all 3 functions including leap year & business days)", () => {
  const diff = fex.fex_days_between_dates("2024-02-28", "2024-03-01");
  assert.equal(diff.days, 2);
  assert.equal(diff.business_days, 2);

  const added = fex.fex_add_days_to_date("2026-01-30", { days: 5 });
  assert.equal(added.iso, "2026-02-04");

  const biz = fex.fex_add_days_to_date("2026-01-02", { days: 1, business_only: true });
  assert.equal(biz.iso, "2026-01-05");

  const sub = fex.fex_subtract_days_from_date("2026-03-01", { days: 1 });
  assert.equal(sub.iso, "2026-02-28");
});
