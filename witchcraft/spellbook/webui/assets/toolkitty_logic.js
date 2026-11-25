(function (root) {
  "use strict";

  function _randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function _pick(arr) {
    return arr[_randInt(0, arr.length - 1)];
  }

  function _onlyDigits(str) {
    return String(str || "").replace(/\D+/g, "");
  }

  function _pad(num, len) {
    return String(num).padStart(len, "0");
  }

  function _mod11(digits, weights) {
    let sum = 0;
    for (let i = 0; i < weights.length; i++) {
      sum += Number(digits[i]) * weights[i];
    }
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  }

  const _STATE_FISCAL_DIGIT = {
    RS: 0,
    DF: 1, GO: 1, MS: 1, MT: 1, TO: 1,
    AC: 2, AM: 2, AP: 2, PA: 2, RO: 2, RR: 2,
    CE: 3, MA: 3, PI: 3,
    AL: 4, PB: 4, PE: 4, RN: 4,
    BA: 5, SE: 5,
    MG: 6,
    ES: 7, RJ: 7,
    SP: 8,
    PR: 9, SC: 9,
  };

  const _STATE_VOTER_CODE = {
    SP: "01", MG: "02", RJ: "03", RS: "04", BA: "05", PR: "06", CE: "07",
    PE: "08", SC: "09", GO: "10", MA: "11", PB: "12", PA: "13", ES: "14",
    PI: "15", RN: "16", AL: "17", MT: "18", MS: "19", DF: "20", SE: "21",
    AM: "22", RO: "23", AC: "24", AP: "25", RR: "26", TO: "27", ZZ: "28",
  };

  const _STATE_CEP_RANGES = {
    SP: [1000000, 19999999, "Sao Paulo"],
    RJ: [20000000, 28999999, "Rio de Janeiro"],
    ES: [29000000, 29999999, "Vitoria"],
    MG: [30000000, 39999999, "Belo Horizonte"],
    BA: [40000000, 48999999, "Salvador"],
    SE: [49000000, 49999999, "Aracaju"],
    PE: [50000000, 56999999, "Recife"],
    AL: [57000000, 57999999, "Maceio"],
    PB: [58000000, 58999999, "Joao Pessoa"],
    RN: [59000000, 59999999, "Natal"],
    CE: [60000000, 63999999, "Fortaleza"],
    PI: [64000000, 64999999, "Teresina"],
    MA: [65000000, 65999999, "Sao Luis"],
    PA: [66000000, 68899999, "Belem"],
    AP: [68900000, 68999999, "Macapa"],
    AM: [69000000, 69299999, "Manaus"],
    RR: [69300000, 69399999, "Boa Vista"],
    AC: [69900000, 69999999, "Rio Branco"],
    DF: [70000000, 72799999, "Brasilia"],
    GO: [72800000, 76799999, "Goiania"],
    RO: [76800000, 76999999, "Porto Velho"],
    TO: [77000000, 77999999, "Palmas"],
    MT: [78000000, 78899999, "Cuiaba"],
    MS: [79000000, 79999999, "Campo Grande"],
    PR: [80000000, 87999999, "Curitiba"],
    SC: [88000000, 89999999, "Florianopolis"],
    RS: [90000000, 99999999, "Porto Alegre"],
  };

  const _FIRST_NAMES_M = [
    "Liam", "Noah", "Oliver", "James", "Lucas", "Henry", "Ethan", "Daniel",
    "Nathan", "Samuel", "Gabriel", "Ryan", "Adam", "David", "Owen", "Caleb",
    "Isaac", "Julian", "Aaron", "Victor", "Adrian", "Arthur", "Marcus", "Evan",
  ];

  const _FIRST_NAMES_F = [
    "Emma", "Olivia", "Sophia", "Clara", "Hannah", "Grace", "Chloe", "Nora",
    "Alice", "Maya", "Elena", "Sarah", "Laura", "Rachel", "Julia", "Claire",
    "Eva", "Naomi", "Audrey", "Stella", "Hazel", "Iris", "Lucy", "Lydia",
  ];

  const _LAST_NAMES = [
    "Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Wilson",
    "Anderson", "Taylor", "Thomas", "Moore", "Martin", "Clark", "Lewis", "Walker",
    "Hall", "Young", "Allen", "King", "Wright", "Scott", "Green", "Baker",
    "Adams", "Nelson", "Carter", "Mitchell", "Roberts", "Turner",
  ];

  const _STREETS = [
    "Oak Street", "Maple Avenue", "Cedar Lane", "Pine Road", "Elm Boulevard",
    "Park Avenue", "Sunset Drive", "River Road", "Highland Street", "Lakeview Avenue",
    "Main Street", "Liberty Avenue",
  ];

  const _DISTRICTS = [
    "Downtown", "Midtown", "Westside", "Northgate", "Eastwood",
    "Brookside", "Oakridge", "Fairview", "Riverside", "Greenfield", "Hillcrest",
  ];

  const _VEHICLES = [
    { make: "Volkswagen", model: "Golf TSI" },
    { make: "Volkswagen", model: "Polo Highline" },
    { make: "Chevrolet", model: "Onix LTZ" },
    { make: "Chevrolet", model: "Tracker Premier" },
    { make: "Fiat", model: "Argo Drive" },
    { make: "Fiat", model: "Strada Freedom" },
    { make: "Hyundai", model: "Elantra SEL" },
    { make: "Toyota", model: "Corolla XEi" },
    { make: "Honda", model: "Civic Touring" },
    { make: "Renault", model: "Duster Iconic" },
    { make: "Jeep", model: "Compass Longitude" },
    { make: "Ford", model: "Ranger XLT" },
  ];

  const _VEHICLE_COLORS = ["Black", "White", "Silver", "Gray", "Red", "Blue", "Green"];

  const _LOREM_WORDS = (
    "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor " +
    "incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud " +
    "exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute " +
    "irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla " +
    "pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia " +
    "deserunt mollit anim id est laborum"
  ).split(" ");

  function fex_generate_cpf(opts) {
    const o = opts || {};
    const state = String(o.state || "").toUpperCase();
    const formatted = o.formatted !== false;
    const d = [];
    for (let i = 0; i < 8; i++) d.push(_randInt(0, 9));
    d.push(state in _STATE_FISCAL_DIGIT ? _STATE_FISCAL_DIGIT[state] : _randInt(0, 9));
    if (d.every((v) => v === d[0])) d[0] = (d[0] + 1) % 10;
    d.push(_mod11(d, [10, 9, 8, 7, 6, 5, 4, 3, 2]));
    d.push(_mod11(d, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]));
    const raw = d.join("");
    return formatted ? raw.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4") : raw;
  }

  function fex_validate_cpf(value) {
    const raw = _onlyDigits(value);
    if (raw.length !== 11 || /^(\d)\1{10}$/.test(raw)) return false;
    const d = raw.split("").map(Number);
    const dv1 = _mod11(d, [10, 9, 8, 7, 6, 5, 4, 3, 2]);
    const dv2 = _mod11(d, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
    return d[9] === dv1 && d[10] === dv2;
  }

  function fex_generate_cnpj(opts) {
    const o = opts || {};
    const formatted = o.formatted !== false;
    const d = [];
    for (let i = 0; i < 8; i++) d.push(_randInt(0, 9));
    d.push(0, 0, 0, 1);
    if (d.every((v) => v === d[0])) d[0] = 1;
    d.push(_mod11(d, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
    d.push(_mod11(d, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
    const raw = d.join("");
    return formatted ? raw.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5") : raw;
  }

  function fex_validate_cnpj(value) {
    const raw = _onlyDigits(value);
    if (raw.length !== 14 || /^(\d)\1{13}$/.test(raw)) return false;
    const d = raw.split("").map(Number);
    const dv1 = _mod11(d, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
    const dv2 = _mod11(d, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
    return d[12] === dv1 && d[13] === dv2;
  }

  function _calcRgDv(digits8) {
    let sum = 0;
    for (let i = 0; i < 8; i++) sum += Number(digits8[i]) * (i + 2);
    const rem = 11 - (sum % 11);
    if (rem === 10) return "X";
    if (rem === 11) return "0";
    return String(rem);
  }

  function fex_generate_rg(opts) {
    const o = opts || {};
    const formatted = o.formatted !== false;
    const d = [];
    for (let i = 0; i < 8; i++) d.push(_randInt(0, 9));
    if (d.every((v) => v === 0)) d[0] = 1;
    const dv = _calcRgDv(d);
    const raw = d.join("") + dv;
    return formatted ? `${raw.slice(0, 2)}.${raw.slice(2, 5)}.${raw.slice(5, 8)}-${raw.slice(8)}` : raw;
  }

  function fex_validate_rg(value) {
    const cleaned = String(value || "").toUpperCase().replace(/[^0-9X]/g, "");
    if (!/^\d{8}[0-9X]$/.test(cleaned) || /^0{8}/.test(cleaned)) return false;
    return _calcRgDv(cleaned.slice(0, 8)) === cleaned[8];
  }

  function _calcCnhDvs(digits9) {
    let sum1 = 0;
    for (let i = 0; i < 9; i++) sum1 += Number(digits9[i]) * (9 - i);
    let dv1 = sum1 % 11;
    let dsc = 0;
    if (dv1 >= 10) {
      dv1 = 0;
      dsc = 2;
    }
    let sum2 = 0;
    for (let i = 0; i < 9; i++) sum2 += Number(digits9[i]) * (i + 1);
    let x = (sum2 % 11) - dsc;
    if (x < 0) x += 11;
    const dv2 = x >= 10 ? 0 : x;
    return [dv1, dv2];
  }

  function fex_generate_cnh() {
    const d = [];
    for (let i = 0; i < 9; i++) d.push(_randInt(0, 9));
    if (d.every((v) => v === d[0])) d[0] = (d[0] + 1) % 10;
    const [dv1, dv2] = _calcCnhDvs(d);
    return d.join("") + String(dv1) + String(dv2);
  }

  function fex_validate_cnh(value) {
    const raw = _onlyDigits(value);
    if (raw.length !== 11 || /^(\d)\1{10}$/.test(raw)) return false;
    const [dv1, dv2] = _calcCnhDvs(raw.slice(0, 9));
    return Number(raw[9]) === dv1 && Number(raw[10]) === dv2;
  }

  function fex_generate_pis(opts) {
    const o = opts || {};
    const formatted = o.formatted !== false;
    const d = [];
    for (let i = 0; i < 10; i++) d.push(_randInt(0, 9));
    if (d.every((v) => v === d[0])) d[0] = (d[0] + 1) % 10;
    const dv = _mod11(d, [3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
    const raw = d.join("") + String(dv);
    return formatted ? raw.replace(/(\d{3})(\d{5})(\d{2})(\d)/, "$1.$2.$3-$4") : raw;
  }

  function fex_validate_pis(value) {
    const raw = _onlyDigits(value);
    if (raw.length !== 11 || /^(\d)\1{10}$/.test(raw)) return false;
    const dv = _mod11(raw.slice(0, 10), [3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
    return Number(raw[10]) === dv;
  }

  function _calcRenavamDv(digits10) {
    const w = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < 10; i++) sum += Number(digits10[i]) * w[i];
    const r = (sum * 10) % 11;
    return r >= 10 ? 0 : r;
  }

  function fex_generate_renavam() {
    const d = [];
    for (let i = 0; i < 10; i++) d.push(_randInt(0, 9));
    if (d.every((v) => v === 0)) d[0] = 1;
    return d.join("") + String(_calcRenavamDv(d));
  }

  function fex_validate_renavam(value) {
    let raw = _onlyDigits(value);
    if (raw.length === 9) raw = "00" + raw;
    if (raw.length !== 11 || /^0{11}$/.test(raw)) return false;
    return Number(raw[10]) === _calcRenavamDv(raw.slice(0, 10));
  }

  function _calcVoterIdDvs(seq8, stateCode) {
    let sum1 = 0;
    for (let i = 0; i < 8; i++) sum1 += Number(seq8[i]) * (i + 2);
    let dv1 = sum1 % 11;
    if (dv1 === 10) dv1 = 0;
    else if (dv1 === 0 && (stateCode === "01" || stateCode === "02")) dv1 = 1;

    const sum2 = Number(stateCode[0]) * 7 + Number(stateCode[1]) * 8 + dv1 * 9;
    let dv2 = sum2 % 11;
    if (dv2 === 10) dv2 = 0;
    else if (dv2 === 0 && (stateCode === "01" || stateCode === "02")) dv2 = 1;
    return [dv1, dv2];
  }

  function fex_generate_voter_id(opts) {
    const o = opts || {};
    const state = String(o.state || "").toUpperCase();
    const formatted = o.formatted !== false;
    const stateCode = _STATE_VOTER_CODE[state] || _pad(_randInt(1, 28), 2);
    let seq = "";
    for (let i = 0; i < 8; i++) seq += String(_randInt(0, 9));
    if (/^0{8}$/.test(seq)) seq = "10000001";
    const [dv1, dv2] = _calcVoterIdDvs(seq, stateCode);
    const raw = seq + stateCode + String(dv1) + String(dv2);
    return formatted ? raw.replace(/(\d{4})(\d{4})(\d{4})/, "$1 $2 $3") : raw;
  }

  function fex_validate_voter_id(value) {
    const raw = _onlyDigits(value);
    if (raw.length !== 12 || /^0{12}$/.test(raw)) return false;
    const seq8 = raw.slice(0, 8);
    const stateCode = raw.slice(8, 10);
    const stateNum = Number(stateCode);
    if (stateNum < 1 || stateNum > 28) return false;
    const [dv1, dv2] = _calcVoterIdDvs(seq8, stateCode);
    return Number(raw[10]) === dv1 && Number(raw[11]) === dv2;
  }

  function _calcCertificateDvs(digits30) {
    let s1 = 0;
    for (let i = 0; i < 30; i++) s1 += Number(digits30[i]) * ((i + 2) % 11);
    const dv1 = s1 % 11 === 10 ? 1 : s1 % 11;

    const d31 = digits30 + String(dv1);
    let s2 = 0;
    for (let i = 0; i < 31; i++) s2 += Number(d31[i]) * ((i + 1) % 11);
    const dv2 = s2 % 11 === 10 ? 1 : s2 % 11;
    return [dv1, dv2];
  }

  function fex_generate_certificate(opts) {
    const o = opts || {};
    const typeMap = { birth: "1", marriage: "2", death: "4" };
    const typeKey = String(o.type || "birth").toLowerCase();
    const typeCode = typeMap[typeKey] || "1";
    const formatted = o.formatted !== false;

    const registry = _pad(_randInt(1, 999999), 6);
    const archive = "01";
    const service = "55";
    const year = String(_randInt(1980, 2025));
    const book = _pad(_randInt(1, 99999), 5);
    const page = _pad(_randInt(1, 999), 3);
    const entry = _pad(_randInt(1, 9999999), 7);

    const base30 = registry + archive + service + year + typeCode + book + page + entry;
    const [dv1, dv2] = _calcCertificateDvs(base30);
    const raw = base30 + String(dv1) + String(dv2);
    if (!formatted) return raw;
    return `${registry} ${archive} ${service} ${year} ${typeCode} ${book} ${page} ${entry}-${dv1}${dv2}`;
  }

  function fex_validate_certificate(value) {
    const raw = _onlyDigits(value);
    if (raw.length !== 32 || /^0{32}$/.test(raw)) return false;
    const [dv1, dv2] = _calcCertificateDvs(raw.slice(0, 30));
    return Number(raw[30]) === dv1 && Number(raw[31]) === dv2;
  }

  function _ieValidate(raw, state) {
    const u = String(state || "SP").toUpperCase();
    if (!/^\d+$/.test(raw) || /^0+$/.test(raw)) return false;

    if (u === "SP") {
      if (raw.length !== 12) return false;
      const w1 = [1, 3, 4, 5, 6, 7, 8, 10];
      let s1 = 0;
      for (let i = 0; i < 8; i++) s1 += Number(raw[i]) * w1[i];
      const dv1 = (s1 % 11) % 10;
      if (Number(raw[8]) !== dv1) return false;
      const w2 = [3, 2, 10, 9, 8, 7, 6, 5, 4, 3, 2];
      let s2 = 0;
      for (let i = 0; i < 11; i++) s2 += Number(raw[i]) * w2[i];
      const dv2 = (s2 % 11) % 10;
      return Number(raw[11]) === dv2;
    }

    if (u === "RJ") {
      if (raw.length !== 8) return false;
      const dv = _mod11(raw.slice(0, 7), [2, 7, 6, 5, 4, 3, 2]);
      return Number(raw[7]) === dv;
    }

    if (u === "MG") {
      if (raw.length !== 13) return false;
      const body12 = raw.slice(0, 3) + "0" + raw.slice(3, 11);
      let s1 = 0;
      for (let i = 0; i < body12.length; i++) {
        const prod = Number(body12[i]) * (i % 2 === 0 ? 1 : 2);
        s1 += Math.floor(prod / 10) + (prod % 10);
      }
      const dv1 = (Math.ceil(s1 / 10) * 10 - s1) % 10;
      if (Number(raw[11]) !== dv1) return false;
      const w2 = [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
      const dv2 = _mod11(raw.slice(0, 12), w2);
      return Number(raw[12]) === dv2;
    }

    if (u === "RS") {
      if (raw.length !== 10) return false;
      const dv = _mod11(raw.slice(0, 9), [2, 9, 8, 7, 6, 5, 4, 3, 2]);
      return Number(raw[9]) === dv;
    }

    if (u === "PR") {
      if (raw.length !== 10) return false;
      const dv1 = _mod11(raw.slice(0, 8), [3, 2, 7, 6, 5, 4, 3, 2]);
      if (Number(raw[8]) !== dv1) return false;
      const dv2 = _mod11(raw.slice(0, 9), [4, 3, 2, 7, 6, 5, 4, 3, 2]);
      return Number(raw[9]) === dv2;
    }

    if (u === "DF") {
      if (raw.length !== 13 || !raw.startsWith("07")) return false;
      const dv1 = _mod11(raw.slice(0, 11), [4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
      if (Number(raw[11]) !== dv1) return false;
      const dv2 = _mod11(raw.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
      return Number(raw[12]) === dv2;
    }

    if (u === "PE") {
      if (raw.length !== 9) return false;
      const dv1 = _mod11(raw.slice(0, 7), [8, 7, 6, 5, 4, 3, 2]);
      if (Number(raw[7]) !== dv1) return false;
      const dv2 = _mod11(raw.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]);
      return Number(raw[8]) === dv2;
    }

    if (u === "BA") {
      if (raw.length !== 9) return false;
      const first = Number(raw[0]);
      const mod = first === 6 || first === 7 || first === 9 ? 11 : 10;
      const calcBa = (digits, weights) => {
        let s = 0;
        for (let i = 0; i < weights.length; i++) s += Number(digits[i]) * weights[i];
        const r = s % mod;
        if (mod === 10) return r === 0 ? 0 : 10 - r;
        return r < 2 ? 0 : 11 - r;
      };
      const dv2 = calcBa(raw.slice(0, 7), [8, 7, 6, 5, 4, 3, 2]);
      if (Number(raw[8]) !== dv2) return false;
      const dv1 = calcBa(raw.slice(0, 7) + String(dv2), [9, 8, 7, 6, 5, 4, 3, 2]);
      return Number(raw[7]) === dv1;
    }

    if (raw.length !== 9) return false;
    const dv = _mod11(raw.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]);
    return Number(raw[8]) === dv;
  }

  function fex_generate_state_registration(state, opts) {
    const u = String(state || "SP").toUpperCase();
    const o = opts || {};
    const formatted = o.formatted !== false;

    let raw = "";
    if (u === "SP") {
      const b = Array.from({ length: 8 }, () => _randInt(0, 9));
      if (b[0] === 0) b[0] = 1;
      const w1 = [1, 3, 4, 5, 6, 7, 8, 10];
      let s1 = 0;
      for (let i = 0; i < 8; i++) s1 += b[i] * w1[i];
      const dv1 = (s1 % 11) % 10;
      const b11 = [...b, dv1, _randInt(0, 9), _randInt(0, 9)];
      const w2 = [3, 2, 10, 9, 8, 7, 6, 5, 4, 3, 2];
      let s2 = 0;
      for (let i = 0; i < 11; i++) s2 += b11[i] * w2[i];
      const dv2 = (s2 % 11) % 10;
      raw = b11.join("") + String(dv2);
      return formatted ? raw.replace(/(\d{3})(\d{3})(\d{3})(\d{3})/, "$1.$2.$3.$4") : raw;
    }
    if (u === "RJ") {
      const b = Array.from({ length: 7 }, () => _randInt(0, 9));
      if (b[0] === 0) b[0] = 7;
      const dv = _mod11(b, [2, 7, 6, 5, 4, 3, 2]);
      raw = b.join("") + String(dv);
      return formatted ? raw.replace(/(\d{2})(\d{3})(\d{2})(\d)/, "$1.$2.$3-$4") : raw;
    }
    if (u === "MG") {
      const b = Array.from({ length: 11 }, () => _randInt(0, 9));
      if (b[0] === 0) b[0] = 1;
      const body12 = b.slice(0, 3).join("") + "0" + b.slice(3, 11).join("");
      let s1 = 0;
      for (let i = 0; i < body12.length; i++) {
        const prod = Number(body12[i]) * (i % 2 === 0 ? 1 : 2);
        s1 += Math.floor(prod / 10) + (prod % 10);
      }
      const dv1 = (Math.ceil(s1 / 10) * 10 - s1) % 10;
      const b12 = [...b, dv1];
      const dv2 = _mod11(b12, [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
      raw = b12.join("") + String(dv2);
      return formatted ? raw.replace(/(\d{3})(\d{3})(\d{3})(\d{4})/, "$1.$2.$3/$4") : raw;
    }
    if (u === "RS") {
      const b = Array.from({ length: 9 }, () => _randInt(0, 9));
      b[0] = _randInt(1, 4);
      const dv = _mod11(b, [2, 9, 8, 7, 6, 5, 4, 3, 2]);
      raw = b.join("") + String(dv);
      return formatted ? raw.replace(/(\d{3})(\d{7})/, "$1/$2") : raw;
    }
    if (u === "PR") {
      const b = Array.from({ length: 8 }, () => _randInt(0, 9));
      if (b[0] === 0) b[0] = 1;
      const dv1 = _mod11(b, [3, 2, 7, 6, 5, 4, 3, 2]);
      const dv2 = _mod11([...b, dv1], [4, 3, 2, 7, 6, 5, 4, 3, 2]);
      raw = b.join("") + String(dv1) + String(dv2);
      return formatted ? raw.replace(/(\d{3})(\d{5})(\d{2})/, "$1.$2-$3") : raw;
    }
    if (u === "DF") {
      const b = [0, 7, ...Array.from({ length: 7 }, () => _randInt(0, 9)), 0, 1];
      const dv1 = _mod11(b, [4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
      const dv2 = _mod11([...b, dv1], [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
      raw = b.join("") + String(dv1) + String(dv2);
      return formatted ? raw.replace(/(\d{11})(\d{2})/, "$1-$2") : raw;
    }
    if (u === "PE") {
      const b = Array.from({ length: 7 }, () => _randInt(0, 9));
      if (b[0] === 0) b[0] = 1;
      const dv1 = _mod11(b, [8, 7, 6, 5, 4, 3, 2]);
      const dv2 = _mod11([...b, dv1], [9, 8, 7, 6, 5, 4, 3, 2]);
      raw = b.join("") + String(dv1) + String(dv2);
      return formatted ? raw.replace(/(\d{7})(\d{2})/, "$1-$2") : raw;
    }
    if (u === "BA") {
      const b = Array.from({ length: 7 }, () => _randInt(0, 9));
      b[0] = _randInt(1, 5);
      const calc10 = (digits, weights) => {
        let s = 0;
        for (let i = 0; i < weights.length; i++) s += Number(digits[i]) * weights[i];
        const r = s % 10;
        return r === 0 ? 0 : 10 - r;
      };
      const dv2 = calc10(b, [8, 7, 6, 5, 4, 3, 2]);
      const dv1 = calc10([...b, dv2], [9, 8, 7, 6, 5, 4, 3, 2]);
      raw = b.join("") + String(dv1) + String(dv2);
      return formatted ? raw.replace(/(\d{7})(\d{2})/, "$1-$2") : raw;
    }

    const b = Array.from({ length: 8 }, () => _randInt(0, 9));
    if (b[0] === 0) b[0] = 1;
    const dv = _mod11(b, [9, 8, 7, 6, 5, 4, 3, 2]);
    raw = b.join("") + String(dv);
    return formatted ? raw.replace(/(\d{3})(\d{3})(\d{3})/, "$1.$2.$3") : raw;
  }

  function fex_validate_state_registration(value, state) {
    return _ieValidate(_onlyDigits(value), state || "SP");
  }

  function _bankCalcDv(bank, branch, account, operation) {
    const br = _onlyDigits(branch);
    const ac = _onlyDigits(account);
    if (bank === "001") {
      const brP = br.padStart(4, "0");
      const acP = ac.padStart(8, "0");
      const calc = (digits, weights) => {
        let s = 0;
        for (let i = 0; i < weights.length; i++) s += Number(digits[i]) * weights[i];
        const r = 11 - (s % 11);
        if (r === 10) return "X";
        if (r === 11) return "0";
        return String(r);
      };
      return {
        branchDv: calc(brP, [5, 4, 3, 2]),
        accountDv: calc(acP, [9, 8, 7, 6, 5, 4, 3, 2]),
      };
    }
    if (bank === "237") {
      const brP = br.padStart(4, "0");
      const acP = ac.padStart(7, "0");
      const calcBr = (digits) => {
        const w = [5, 4, 3, 2];
        let s = 0;
        for (let i = 0; i < 4; i++) s += Number(digits[i]) * w[i];
        const r = 11 - (s % 11);
        if (r === 10) return "P";
        if (r === 11) return "0";
        return String(r);
      };
      const calcAc = (digits) => {
        const w = [2, 7, 6, 5, 4, 3, 2];
        let s = 0;
        for (let i = 0; i < 7; i++) s += Number(digits[i]) * w[i];
        const rem = s % 11;
        if (rem === 0) return "0";
        if (rem === 1) return "P";
        return String(11 - rem);
      };
      return { branchDv: calcBr(brP), accountDv: calcAc(acP) };
    }
    if (bank === "341") {
      const seq = br.padStart(4, "0") + ac.padStart(5, "0");
      let sum = 0;
      for (let i = 0; i < seq.length; i++) {
        const p = Number(seq[i]) * (i % 2 === 0 ? 2 : 1);
        sum += p > 9 ? Math.floor(p / 10) + (p % 10) : p;
      }
      const dv = (10 - (sum % 10)) % 10;
      return { branchDv: "", accountDv: String(dv) };
    }
    if (bank === "104") {
      const op = _onlyDigits(operation || "001").padStart(3, "0");
      const seq = br.padStart(4, "0") + op + ac.padStart(8, "0");
      const w = [8, 7, 6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
      let sum = 0;
      for (let i = 0; i < w.length; i++) sum += Number(seq[i]) * w[i];
      const r = (sum * 10) % 11;
      return { branchDv: "", accountDv: String(r === 10 ? 0 : r) };
    }
    if (bank === "033") {
      const seq = br.padStart(4, "0") + "00" + ac.padStart(8, "0");
      const w = [9, 7, 3, 1, 0, 0, 9, 7, 1, 3, 1, 9, 7, 3];
      let sum = 0;
      for (let i = 0; i < w.length; i++) sum += (Number(seq[i]) * w[i]) % 10;
      const dv = (10 - (sum % 10)) % 10;
      return { branchDv: "", accountDv: String(dv) };
    }
    return null;
  }

  const _BANKS_META = {
    "001": { name: "Banco do Brasil", acLen: 8, hasBrDv: true },
    "237": { name: "Bradesco", acLen: 7, hasBrDv: true },
    "341": { name: "Itau Unibanco", acLen: 5, hasBrDv: false },
    "104": { name: "Caixa Economica", acLen: 8, hasBrDv: false, operation: "001" },
    "033": { name: "Santander", acLen: 8, hasBrDv: false },
  };

  function fex_generate_bank_account(opts) {
    const o = opts || {};
    const bank = _BANKS_META[o.bank] ? o.bank : _pick(Object.keys(_BANKS_META));
    const meta = _BANKS_META[bank];
    const br = _pad(_randInt(1, 9999), 4);
    const ac = _pad(_randInt(1, Math.pow(10, meta.acLen) - 1), meta.acLen);
    const operation = meta.operation || "";
    const dvs = _bankCalcDv(bank, br, ac, operation);
    return {
      bank_code: bank,
      bank_name: meta.name,
      branch: meta.hasBrDv ? `${br}-${dvs.branchDv}` : br,
      operation,
      account: `${ac}-${dvs.accountDv}`,
    };
  }

  function fex_validate_bank_account(opts) {
    const o = opts || {};
    const bank = String(o.bank || "").trim();
    const meta = _BANKS_META[bank];
    if (!meta) return { valid: false, message: "Unsupported bank code" };

    const brRaw = String(o.branch || "").toUpperCase().trim();
    const acRaw = String(o.account || "").toUpperCase().trim();
    if (!brRaw || !acRaw) return { valid: false, message: "Branch and account are required" };

    let brNum = brRaw;
    let brDvGiven = "";
    if (meta.hasBrDv) {
      if (brRaw.includes("-")) {
        const parts = brRaw.split("-");
        brNum = _onlyDigits(parts[0]);
        brDvGiven = parts[1].replace(/[^0-9XP]/g, "");
      } else {
        const clean = brRaw.replace(/[^0-9XP]/g, "");
        brNum = clean.slice(0, -1);
        brDvGiven = clean.slice(-1);
      }
    } else {
      brNum = _onlyDigits(brRaw);
    }

    let acNum = "";
    let acDvGiven = "";
    if (acRaw.includes("-")) {
      const parts = acRaw.split("-");
      acNum = _onlyDigits(parts[0]);
      acDvGiven = parts[1].replace(/[^0-9XP]/g, "");
    } else {
      const clean = acRaw.replace(/[^0-9XP]/g, "");
      acNum = clean.slice(0, -1);
      acDvGiven = clean.slice(-1);
    }

    if (!brNum || !acNum || !acDvGiven) {
      return { valid: false, message: "Invalid format" };
    }

    const expected = _bankCalcDv(bank, brNum, acNum, o.operation || meta.operation || "");
    const brOk = !meta.hasBrDv || brDvGiven === expected.branchDv || (bank === "237" && brDvGiven === "0" && expected.branchDv === "P");
    const acOk = acDvGiven === expected.accountDv || (bank === "237" && acDvGiven === "0" && expected.accountDv === "P");
    const valid = brOk && acOk;
    return {
      valid,
      bank_name: meta.name,
      branch_valid: brOk,
      account_valid: acOk,
      expected_branch_dv: expected.branchDv,
      expected_account_dv: expected.accountDv,
    };
  }

  const _CARD_BRANDS = {
    visa: { name: "Visa", prefixes: ["4539", "4556", "4916", "4532", "4929"], len: 16, cvvLen: 3 },
    mastercard: { name: "Mastercard", prefixes: ["51", "52", "53", "54", "55"], len: 16, cvvLen: 3 },
    amex: { name: "American Express", prefixes: ["34", "37"], len: 15, cvvLen: 4 },
    elo: { name: "Elo", prefixes: ["636368", "438935", "504175", "451416"], len: 16, cvvLen: 3 },
    hipercard: { name: "Hipercard", prefixes: ["606282"], len: 16, cvvLen: 3 },
    discover: { name: "Discover", prefixes: ["6011"], len: 16, cvvLen: 3 },
  };

  function _luhnCheckDigit(partialDigits) {
    let sum = 0;
    let dbl = true;
    for (let i = partialDigits.length - 1; i >= 0; i--) {
      let n = Number(partialDigits[i]);
      if (dbl) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      dbl = !dbl;
    }
    return (10 - (sum % 10)) % 10;
  }

  function _detectCardBrand(raw) {
    if (/^606282/.test(raw)) return "Hipercard";
    if (/^(636368|438935|504175|451416|636297)/.test(raw)) return "Elo";
    if (/^3[47]/.test(raw)) return "American Express";
    if (/^6011|^65/.test(raw)) return "Discover";
    if (/^5[1-5]|^2[2-7]/.test(raw)) return "Mastercard";
    if (/^4/.test(raw)) return "Visa";
    return "Unknown";
  }

  function fex_generate_credit_card(opts) {
    const o = opts || {};
    const key = String(o.brand || "visa").toLowerCase();
    const spec = _CARD_BRANDS[key] || _CARD_BRANDS.visa;
    const formatted = o.formatted !== false;
    let body = _pick(spec.prefixes);
    while (body.length < spec.len - 1) body += String(_randInt(0, 9));
    const full = body + String(_luhnCheckDigit(body));
    const spaced = spec.len === 15
      ? `${full.slice(0, 4)} ${full.slice(4, 10)} ${full.slice(10)}`
      : full.replace(/(\d{4})(?=\d)/g, "$1 ");
    const month = _pad(_randInt(1, 12), 2);
    const year = String(_randInt(2027, 2033));
    const cvv = _pad(_randInt(0, Math.pow(10, spec.cvvLen) - 1), spec.cvvLen);
    return {
      brand: spec.name,
      number: formatted ? spaced : full,
      expiration: `${month}/${year}`,
      cvv,
    };
  }

  function fex_validate_credit_card(value) {
    const raw = _onlyDigits(value);
    if (raw.length < 13 || raw.length > 19 || /^0+$/.test(raw)) {
      return { valid: false, brand: "Unknown" };
    }
    let sum = 0;
    let dbl = false;
    for (let i = raw.length - 1; i >= 0; i--) {
      let n = Number(raw[i]);
      if (dbl) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      dbl = !dbl;
    }
    return {
      valid: sum % 10 === 0,
      brand: _detectCardBrand(raw),
      digits: raw.length,
    };
  }

  function fex_generate_license_plate(opts) {
    const o = opts || {};
    const format = String(o.format || "mercosul").toLowerCase();
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const L = () => letters[_randInt(0, 25)];
    const D = () => String(_randInt(0, 9));
    if (format === "legacy") {
      const sep = o.formatted === false ? "" : "-";
      return `${L()}${L()}${L()}${sep}${D()}${D()}${D()}${D()}`;
    }
    return `${L()}${L()}${L()}${D()}${L()}${D()}${D()}`;
  }

  function fex_generate_vehicle(opts) {
    const o = opts || {};
    const v = _pick(_VEHICLES);
    const vinChars = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789";
    let vin = "9BW";
    for (let i = 0; i < 14; i++) vin += vinChars[_randInt(0, vinChars.length - 1)];
    return {
      make: v.make,
      model: v.model,
      year: _randInt(2012, 2026),
      color: _pick(_VEHICLE_COLORS),
      renavam: fex_generate_renavam(),
      plate: fex_generate_license_plate({ format: o.format || "mercosul" }),
      vin,
    };
  }

  function fex_generate_cep(opts) {
    const o = opts || {};
    const states = Object.keys(_STATE_CEP_RANGES);
    const state = _STATE_CEP_RANGES[String(o.state || "").toUpperCase()]
      ? String(o.state).toUpperCase()
      : _pick(states);
    const [min, max, city] = _STATE_CEP_RANGES[state];
    const num = _pad(_randInt(min, max), 8);
    const formatted = o.formatted !== false;
    return {
      cep: formatted ? `${num.slice(0, 5)}-${num.slice(5)}` : num,
      street: `${_randInt(10, 2400)} ${_pick(_STREETS)}`,
      district: _pick(_DISTRICTS),
      city,
      state,
    };
  }

  function fex_generate_names(opts) {
    const o = opts || {};
    const gender = String(o.gender || "random").toLowerCase();
    const count = Math.max(1, Math.min(100, parseInt(o.count, 10) || 1));
    const names = [];
    for (let i = 0; i < count; i++) {
      const g = gender === "m" || gender === "male"
        ? "m"
        : gender === "f" || gender === "female"
          ? "f"
          : _randInt(0, 1) === 0 ? "m" : "f";
      const first = _pick(g === "m" ? _FIRST_NAMES_M : _FIRST_NAMES_F);
      const ln1 = _pick(_LAST_NAMES);
      let ln2 = _pick(_LAST_NAMES);
      if (ln2 === ln1) ln2 = _LAST_NAMES[(_LAST_NAMES.indexOf(ln1) + 1) % _LAST_NAMES.length];
      names.push(`${first} ${ln1} ${ln2}`);
    }
    return names;
  }

  function fex_generate_person(opts) {
    const o = opts || {};
    const gender = String(o.gender || "random").toLowerCase();
    const chosenGender = gender === "m" || gender === "male"
      ? "Male"
      : gender === "f" || gender === "female"
        ? "Female"
        : _randInt(0, 1) === 0 ? "Male" : "Female";
    const name = fex_generate_names({ gender: chosenGender === "Male" ? "m" : "f", count: 1 })[0];
    const mother = fex_generate_names({ gender: "f", count: 1 })[0];
    const father = fex_generate_names({ gender: "m", count: 1 })[0];
    const age = _randInt(18, 75);
    const birthYear = 2026 - age;
    const month = _pad(_randInt(1, 12), 2);
    const day = _pad(_randInt(1, 28), 2);
    const addr = fex_generate_cep({ state: o.state });
    const slug = fex_remove_accents(name).toLowerCase().replace(/\s+/g, ".");
    const areaCode = _pad(_randInt(11, 99), 2);
    const zodiac = [
      "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
      "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
    ];
    const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
    return {
      name,
      gender: chosenGender,
      age,
      birth_date: `${birthYear}-${month}-${day}`,
      cpf: fex_generate_cpf({ state: addr.state, formatted: true }),
      rg: fex_generate_rg({ formatted: true }),
      mother,
      father,
      email: `${slug}@example.com`,
      phone: `(${areaCode}) ${_randInt(2000, 5999)}-${_pad(_randInt(0, 9999), 4)}`,
      mobile: `(${areaCode}) 9${_randInt(7000, 9999)}-${_pad(_randInt(0, 9999), 4)}`,
      cep: addr.cep,
      address: addr.street,
      district: addr.district,
      city: addr.city,
      state: addr.state,
      zodiac: _pick(zodiac),
      blood_type: _pick(bloodTypes),
    };
  }

  function fex_generate_company(opts) {
    const o = opts || {};
    const prefixes = ["Nova", "Apex", "Vortex", "Sigma", "Atlas", "Orion", "Prime", "Nexus", "Helios", "Vector"];
    const sectors = ["Technology", "Systems", "Logistics", "Engineering", "Consulting", "Commerce", "Services", "Solutions"];
    const suffixes = ["LLC", "Inc.", "Corp.", "Ltd."];
    const tradeName = `${_pick(prefixes)} ${_pick(sectors)}`;
    const legalName = `${tradeName} ${_pick(suffixes)}`;
    const addr = fex_generate_cep({ state: o.state });
    const slug = tradeName.toLowerCase().replace(/\s+/g, "");
    const areaCode = _pad(_randInt(11, 99), 2);
    const year = _randInt(2000, 2025);
    return {
      legal_name: legalName,
      trade_name: tradeName,
      cnpj: fex_generate_cnpj({ formatted: true }),
      state_registration: fex_generate_state_registration(addr.state, { formatted: true }),
      founded_date: `${year}-${_pad(_randInt(1, 12), 2)}-${_pad(_randInt(1, 28), 2)}`,
      website: `https://www.${slug}.com`,
      email: `contact@${slug}.com`,
      phone: `(${areaCode}) ${_randInt(3000, 3999)}-${_pad(_randInt(0, 9999), 4)}`,
      cep: addr.cep,
      address: addr.street,
      district: addr.district,
      city: addr.city,
      state: addr.state,
    };
  }

  function fex_generate_resume(data) {
    const d = data || {};
    const lines = [];
    lines.push("========================================");
    lines.push(String(d.name || "FULL NAME").toUpperCase());
    if (d.role) lines.push(String(d.role));
    const contact = [d.email, d.phone, d.location].filter(Boolean).join(" | ");
    if (contact) lines.push(contact);
    lines.push("========================================");
    if (d.objective) {
      lines.push("", "OBJECTIVE", "----------------------------------------", String(d.objective));
    }
    if (d.summary) {
      lines.push("", "PROFESSIONAL SUMMARY", "----------------------------------------", String(d.summary));
    }
    if (d.experience) {
      lines.push("", "EXPERIENCE", "----------------------------------------", String(d.experience));
    }
    if (d.education) {
      lines.push("", "EDUCATION", "----------------------------------------", String(d.education));
    }
    if (d.skills) {
      lines.push("", "SKILLS", "----------------------------------------", String(d.skills));
    }
    return lines.join("\n");
  }

  function _mapAlphaOffset(text, upperStart, lowerStart, digitStart) {
    let out = "";
    for (const ch of String(text || "")) {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90 && upperStart) {
        out += String.fromCodePoint(upperStart + (code - 65));
      } else if (code >= 97 && code <= 122 && lowerStart) {
        out += String.fromCodePoint(lowerStart + (code - 97));
      } else if (code >= 48 && code <= 57 && digitStart) {
        out += String.fromCodePoint(digitStart + (code - 48));
      } else {
        out += ch;
      }
    }
    return out;
  }

  const _UPSIDE_DOWN_MAP = {
    a: "\u0250", b: "q", c: "\u0254", d: "p", e: "\u01DD", f: "\u025F", g: "\u0183",
    h: "\u0265", i: "\u1D09", j: "\u027E", k: "\u029E", l: "l", m: "\u026F", n: "u",
    o: "o", p: "d", q: "b", r: "\u0279", s: "s", t: "\u0287", u: "n", v: "\u028C",
    w: "\u028D", x: "x", y: "\u028E", z: "z",
  };

  function fex_generate_fancy_text(text) {
    const t = String(text || "");
    const upside = Array.from(t.toLowerCase())
      .reverse()
      .map((c) => _UPSIDE_DOWN_MAP[c] || c)
      .join("");
    const fullwidth = Array.from(t)
      .map((c) => {
        const cp = c.charCodeAt(0);
        return cp >= 33 && cp <= 126 ? String.fromCodePoint(cp + 0xFEE0) : c;
      })
      .join("");
    const spaced = Array.from(t).join(" ");
    return {
      bold: _mapAlphaOffset(t, 0x1D400, 0x1D41A, 0x1D7CE),
      italic: _mapAlphaOffset(t, 0x1D434, 0x1D44E, 0),
      monospace: _mapAlphaOffset(t, 0x1D670, 0x1D68A, 0x1D7F6),
      double_struck: _mapAlphaOffset(t, 0x1D538, 0x1D552, 0x1D7D8),
      fraktur: _mapAlphaOffset(t, 0x1D504, 0x1D51E, 0),
      circled: _mapAlphaOffset(t, 0x24B6, 0x24D0, 0),
      fullwidth,
      upside_down: upside,
      spaced,
    };
  }

  function fex_custom_letters(text, style) {
    const t = String(text || "");
    const variants = fex_generate_fancy_text(t);
    const s = String(style || "all").toLowerCase();
    const decorated = {
      box: `[ ${t} ]`,
      brackets: `<< ${t} >>`,
      slashes: `/// ${t} ///`,
      ascii_banner: `+= ${t.toUpperCase()} =+`,
      leet: t.replace(/[aAeEiIoOsStT]/g, (c) => ({ a: "4", e: "3", i: "1", o: "0", s: "5", t: "7" }[c.toLowerCase()])),
      ...variants,
    };
    if (s !== "all" && decorated[s] !== undefined) return decorated[s];
    return decorated;
  }

  function fex_generate_nicknames(opts) {
    const o = opts || {};
    const base = String(o.base || "").trim();
    const count = Math.max(1, Math.min(50, parseInt(o.count, 10) || 10));
    const prefixes = ["dark", "cyber", "neo", "null", "hex", "zero", "ghost", "shadow", "byte", "root", "void", "crypt"];
    const suffixes = ["x", "0x", "dev", "sec", "ops", "net", "bit", "fox", "wolf", "core", "lab", "404"];
    const leet = (s) => s.replace(/[aeios]/gi, (c) => ({ a: "4", e: "3", i: "1", o: "0", s: "5" }[c.toLowerCase()]));
    const result = [];
    for (let i = 0; i < count; i++) {
      const p = _pick(prefixes);
      const s = _pick(suffixes);
      const num = _randInt(10, 999);
      const core = base || p;
      const mode = i % 4;
      if (mode === 0) result.push(`${core}_${s}${num}`);
      else if (mode === 1) result.push(`${p}${base ? "_" + base : ""}_${num}`);
      else if (mode === 2) result.push(`${leet(core)}_${s}`);
      else result.push(`x_${core}_${s}`);
    }
    return result;
  }

  function fex_generate_random_numbers(opts) {
    const o = opts || {};
    let min = parseInt(o.min, 10);
    let max = parseInt(o.max, 10);
    if (Number.isNaN(min)) min = 1;
    if (Number.isNaN(max)) max = 100;
    if (min > max) [min, max] = [max, min];
    const count = Math.max(1, Math.min(10000, parseInt(o.count, 10) || 1));
    const allowDuplicates = o.allow_duplicates !== false;
    const sortResult = Boolean(o.sort);

    const nums = [];
    if (!allowDuplicates) {
      const span = max - min + 1;
      const target = Math.min(count, span);
      const pool = new Set();
      while (pool.size < target) pool.add(_randInt(min, max));
      nums.push(...pool);
    } else {
      for (let i = 0; i < count; i++) nums.push(_randInt(min, max));
    }
    if (sortResult) nums.sort((a, b) => a - b);
    return nums;
  }

  function fex_draw_numbers(opts) {
    const o = opts || {};
    return fex_generate_random_numbers({
      min: o.min,
      max: o.max,
      count: o.count || 1,
      allow_duplicates: Boolean(o.allow_duplicates),
      sort: Boolean(o.sort),
    });
  }

  function fex_draw_list(items, count) {
    const arr = Array.isArray(items)
      ? items.filter((x) => String(x).trim() !== "")
      : String(items || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = _randInt(0, i);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const q = Math.max(1, Math.min(copy.length, parseInt(count, 10) || 1));
    return copy.slice(0, q);
  }

  const _SYMBOLS_DB = [
    { cat: "arrows", items: ["<-", "->", "\u2190", "\u2191", "\u2192", "\u2193", "\u2194", "\u2195", "\u21D0", "\u21D2", "\u21D4", "\u21B3", "\u21BA", "\u21BB"] },
    { cat: "math", items: ["\u00B1", "\u00D7", "\u00F7", "\u2260", "\u2248", "\u2264", "\u2265", "\u221E", "\u221A", "\u2211", "\u220F", "\u222B", "\u03C0", "\u0394", "\u03A9", "\u03BC", "\u00B0", "\u2030"] },
    { cat: "currency", items: ["$", "\u20AC", "\u00A3", "\u00A5", "\u00A2", "\u20BF", "\u20B9", "\u20BD"] },
    { cat: "punctuation", items: ["\u00A7", "\u00B6", "\u2020", "\u2021", "\u2022", "\u2026", "\u00AB", "\u00BB", "\u2014", "\u2013", "\u00A9", "\u00AE", "\u2122"] },
    { cat: "blocks", items: ["\u2588", "\u2593", "\u2592", "\u2591", "\u2580", "\u2584", "\u2500", "\u2502", "\u250C", "\u2510", "\u2514", "\u2518", "\u251C", "\u2524", "\u252C", "\u2534", "\u253C"] },
    { cat: "geometric", items: ["\u25A0", "\u25A1", "\u25B2", "\u25B3", "\u25BC", "\u25BD", "\u25C6", "\u25C7", "\u25CF", "\u25CB", "\u2605", "\u2606"] },
  ];

  function fex_symbol_catalog(category) {
    const c = String(category || "all").toLowerCase();
    if (c === "all" || !c) return _SYMBOLS_DB;
    return _SYMBOLS_DB.filter((g) => g.cat === c);
  }

  function fex_generate_svg_image(opts) {
    const o = opts || {};
    const w = Math.max(16, Math.min(4096, parseInt(o.width, 10) || 400));
    const h = Math.max(16, Math.min(4096, parseInt(o.height, 10) || 300));
    const bg = String(o.bg_color || "#111111").replace(/[^#a-zA-Z0-9(),.% ]/g, "");
    const fg = String(o.text_color || "#1fff00").replace(/[^#a-zA-Z0-9(),.% ]/g, "");
    const label = String(o.text || `${w}x${h}`)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const fontSize = Math.max(12, Math.min(96, Math.floor(Math.min(w, h) / 6)));
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
      `<rect width="100%" height="100%" fill="${bg}"/>` +
      `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" fill="none" stroke="${fg}" stroke-width="2"/>` +
      `<text x="50%" y="50%" fill="${fg}" font-family="monospace" font-size="${fontSize}" text-anchor="middle" dominant-baseline="central">${label}</text>` +
      `</svg>`
    );
  }

  function fex_generate_lorem_ipsum(opts) {
    const o = opts || {};
    const unit = String(o.unit || "paragraphs").toLowerCase();
    const count = Math.max(1, Math.min(500, parseInt(o.count, 10) || 3));

    const makeSentence = (wordCount) => {
      const ws = [];
      for (let i = 0; i < wordCount; i++) ws.push(_LOREM_WORDS[_randInt(0, _LOREM_WORDS.length - 1)]);
      ws[0] = ws[0][0].toUpperCase() + ws[0].slice(1);
      return ws.join(" ") + ".";
    };

    if (unit === "words") {
      const ws = [];
      for (let i = 0; i < count; i++) ws.push(_LOREM_WORDS[i % _LOREM_WORDS.length]);
      ws[0] = ws[0][0].toUpperCase() + ws[0].slice(1);
      return ws.join(" ");
    }
    if (unit === "sentences") {
      const ss = [];
      for (let i = 0; i < count; i++) ss.push(makeSentence(_randInt(8, 16)));
      return ss.join(" ");
    }
    const ps = [];
    for (let i = 0; i < count; i++) {
      const sCount = _randInt(3, 5);
      const ss = [];
      for (let j = 0; j < sCount; j++) ss.push(makeSentence(_randInt(8, 16)));
      ps.push(ss.join(" "));
    }
    return ps.join("\n\n");
  }

  function fex_generate_password(opts) {
    const o = opts || {};
    const length = Math.max(4, Math.min(256, parseInt(o.length, 10) || 16));
    const count = Math.max(1, Math.min(100, parseInt(o.count, 10) || 1));
    const sets = [];
    if (o.uppercase !== false) sets.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    if (o.lowercase !== false) sets.push("abcdefghijklmnopqrstuvwxyz");
    if (o.numbers !== false) sets.push("0123456789");
    if (o.symbols !== false) sets.push("!@#$%^&*()-_=+[]{}|;:,.<>?");
    if (sets.length === 0) sets.push("abcdefghijklmnopqrstuvwxyz0123456789");
    const pool = sets.join("");

    const passwords = [];
    for (let q = 0; q < count; q++) {
      const chars = [];
      for (let s = 0; s < sets.length && chars.length < length; s++) {
        chars.push(sets[s][_randInt(0, sets[s].length - 1)]);
      }
      while (chars.length < length) {
        chars.push(pool[_randInt(0, pool.length - 1)]);
      }
      for (let i = chars.length - 1; i > 0; i--) {
        const j = _randInt(0, i);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      passwords.push(chars.join(""));
    }
    return passwords;
  }

  const _EN_DICT = new Set([
    "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for", "of", "with",
    "by", "from", "up", "about", "into", "over", "after", "is", "are", "was", "were",
    "be", "been", "being", "have", "has", "had", "do", "does", "did", "will", "would",
    "shall", "should", "can", "could", "may", "might", "must", "this", "that", "these",
    "those", "it", "its", "we", "you", "they", "he", "she", "my", "your", "our", "their",
    "not", "no", "yes", "all", "any", "each", "every", "some", "many", "more", "most",
    "other", "new", "old", "good", "bad", "great", "small", "large", "first", "last",
    "next", "time", "year", "month", "week", "day", "hour", "minute", "second", "today",
    "tomorrow", "yesterday", "now", "then", "here", "there", "where", "when", "why", "how",
    "what", "which", "who", "system", "data", "code", "test", "text", "word", "words",
    "string", "number", "numbers", "value", "values", "file", "files", "server", "network",
    "security", "password", "passwords", "tool", "tools", "result", "results", "example",
    "examples", "project", "user", "users", "function", "functions", "program", "browser",
    "page", "screen", "button", "field", "list", "line", "lines", "space", "letter",
    "letters", "simple", "complete", "fast", "correct", "wrong", "problem", "solution",
    "address", "account", "card", "credit", "bank", "date", "dates", "area", "circle",
    "square", "rectangle", "triangle", "pentagon", "hexagon", "polygon", "rhombus",
    "trapezoid", "parallelogram", "ellipse", "receive", "separate", "occurred", "definitely",
    "until", "weird", "friend", "believe", "calculate", "convert", "generate", "validate",
    "remove", "replace", "split", "reverse", "count", "sort", "check", "checker", "spell",
  ]);

  const _COMMON_TYPOS = {
    "teh": "the",
    "adn": "and",
    "recieve": "receive",
    "seperate": "separate",
    "occured": "occurred",
    "definately": "definitely",
    "untill": "until",
    "wierd": "weird",
    "freind": "friend",
    "beleive": "believe",
    "adress": "address",
    "systm": "system",
    "probelm": "problem",
    "funtion": "function",
    "caluclate": "calculate",
    "exmaple": "example",
    "netowrk": "network",
    "resutl": "result",
    "passwrod": "password",
    "valdiate": "validate",
    "genrate": "generate",
    "convret": "convert",
    "acount": "account",
    "numebr": "number",
  };

  function _levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function fex_spell_checker(text) {
    const src = String(text || "");
    const suggestions = [];
    let corrected = src.replace(/[ \t]{2,}/g, " ").replace(/\s+([.,;:!?])/g, "$1");

    const tokens = corrected.match(/[A-Za-z]+/g) || [];
    const seen = new Set();
    for (const tok of tokens) {
      const norm = tok.toLowerCase();
      if (norm.length < 2 || _EN_DICT.has(norm) || seen.has(norm)) continue;
      seen.add(norm);

      if (_COMMON_TYPOS[norm]) {
        const sub = _COMMON_TYPOS[norm];
        suggestions.push({ original: tok, suggestions: [sub] });
        corrected = corrected.replace(new RegExp(`\\b${tok}\\b`, "g"), sub);
        continue;
      }

      const candidates = [];
      for (const word of _EN_DICT) {
        if (Math.abs(word.length - norm.length) > 2) continue;
        const dist = _levenshtein(norm, word);
        if (dist <= 2) candidates.push({ word, dist });
      }
      candidates.sort((a, b) => a.dist - b.dist || a.word.localeCompare(b.word));
      if (candidates.length > 0) {
        suggestions.push({ original: tok, suggestions: candidates.slice(0, 3).map((c) => c.word) });
      }
    }
    return { corrected_text: corrected.trim(), suggestions };
  }

  function fex_alphabetical_order(text, opts) {
    const o = opts || {};
    const sep = o.separator === "comma" ? "," : "\n";
    let items = String(text || "")
      .split(sep === "," ? /,/ : /\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (o.remove_duplicates) {
      const seen = new Set();
      items = items.filter((item) => {
        const k = o.case_sensitive ? item : item.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
    items.sort((a, b) => {
      const cmp = o.case_sensitive
        ? (a < b ? -1 : a > b ? 1 : 0)
        : a.localeCompare(b, "en", { sensitivity: "base" });
      return o.order === "desc" ? -cmp : cmp;
    });
    return items.join(sep === "," ? ", " : "\n");
  }

  function fex_character_counter(text) {
    const t = String(text || "");
    const noSpaces = t.replace(/\s/g, "").length;
    const words = t.trim() ? t.trim().split(/\s+/).length : 0;
    const lines = t.length === 0 ? 0 : t.split(/\r?\n/).length;
    const paragraphs = t.trim() ? t.trim().split(/\r?\n\s*\r?\n/).length : 0;
    let bytes = 0;
    for (const ch of t) {
      const cp = ch.codePointAt(0);
      bytes += cp <= 0x7F ? 1 : cp <= 0x7FF ? 2 : cp <= 0xFFFF ? 3 : 4;
    }
    return {
      characters: t.length,
      characters_no_spaces: noSpaces,
      words,
      lines,
      paragraphs,
      utf8_bytes: bytes,
    };
  }

  function fex_word_occurrence_counter(text, word, opts) {
    const o = opts || {};
    const t = String(text || "");
    const target = String(word || "").trim();
    const cs = Boolean(o.case_sensitive);

    const words = t.match(/[A-Za-zÀ-ÿ0-9_]+/g) || [];
    const freq = {};
    for (const w of words) {
      const k = cs ? w : w.toLowerCase();
      freq[k] = (freq[k] || 0) + 1;
    }

    let occurrences = 0;
    if (target) {
      const tk = cs ? target : target.toLowerCase();
      occurrences = freq[tk] || 0;
    }

    const ranking = Object.entries(freq)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 20)
      .map(([w, count]) => ({ word: w, count }));

    return { word: target, occurrences, total_words: words.length, ranking };
  }

  function fex_text_to_html(text, opts) {
    const o = opts || {};
    const t = String(text || "");
    const mode = String(o.mode || "text_to_html");
    if (mode === "html_to_text") {
      return t
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/p>\s*<p[^>]*>/gi, "\n\n")
        .replace(/<[^>]+>/g, "")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, "\"")
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&");
    }
    const escaped = t
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
    if (!escaped.trim()) return "";
    if (o.wrap_paragraphs === false) return escaped.replace(/\r?\n/g, "<br>\n");
    return escaped
      .split(/\r?\n\s*\r?\n/)
      .map((p) => `<p>${p.replace(/\r?\n/g, "<br>\n")}</p>`)
      .join("\n");
  }

  function fex_cut_text(text, opts) {
    const o = opts || {};
    const t = String(text || "");
    const start = Math.max(0, parseInt(o.start, 10) || 0);
    const end = o.end !== undefined && o.end !== "" && o.end !== null ? parseInt(o.end, 10) : t.length;
    if (o.per_line) {
      return t
        .split(/\r?\n/)
        .map((line) => line.slice(start, end))
        .join("\n");
    }
    return t.slice(start, end);
  }

  function fex_split_string(text, opts) {
    const o = opts || {};
    const t = String(text || "");
    const mode = String(o.mode || "delimiter");
    if (mode === "chunk") {
      const size = Math.max(1, parseInt(o.size, 10) || 10);
      const chunks = [];
      for (let i = 0; i < t.length; i += size) chunks.push(t.slice(i, i + size));
      return chunks;
    }
    const delim = o.delimiter !== undefined && o.delimiter !== "" ? String(o.delimiter) : ",";
    return t.split(delim).map((s) => (o.trim ? s.trim() : s));
  }

  function fex_character_info(text) {
    const chars = Array.from(String(text || ""));
    return chars.map((ch) => {
      const cp = ch.codePointAt(0);
      const hex = cp.toString(16).toUpperCase().padStart(4, "0");
      const bin = cp.toString(2).padStart(8, "0");
      return {
        char: ch,
        decimal: cp,
        unicode: `U+${hex}`,
        hex: `0x${hex}`,
        binary: bin,
        html_entity: `&#${cp};`,
      };
    });
  }

  function fex_reverse_text(text, mode) {
    const t = String(text || "");
    const m = String(mode || "characters");
    if (m === "words") {
      return t.split(/(\s+)/).reverse().join("");
    }
    if (m === "lines") {
      return t.split(/\r?\n/).reverse().join("\n");
    }
    return Array.from(t).reverse().join("");
  }

  function fex_case_converter(text, mode) {
    const t = String(text || "");
    const m = String(mode || "upper").toLowerCase();
    if (m === "upper") return t.toUpperCase();
    if (m === "lower") return t.toLowerCase();
    if (m === "title") {
      return t.toLowerCase().replace(/(^|\s)([a-zà-ÿ])/g, (_, sp, ch) => sp + ch.toUpperCase());
    }
    if (m === "sentence") {
      return t.toLowerCase().replace(/(^\s*[a-zà-ÿ]|[.!?]\s+[a-zà-ÿ])/g, (seg) => seg.toUpperCase());
    }
    if (m === "alternating") {
      return Array.from(t)
        .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
        .join("");
    }
    if (m === "snake") {
      return fex_remove_accents(t).trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    }
    if (m === "kebab") {
      return fex_remove_accents(t).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }
    if (m === "camel") {
      const parts = fex_remove_accents(t).trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      return parts.map((p, i) => (i === 0 ? p : p[0].toUpperCase() + p.slice(1))).join("");
    }
    return t;
  }

  const _ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const _TEENS = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const _TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const _SCALES = ["", "thousand", "million", "billion", "trillion"];

  function _hundredToWords(n) {
    if (n === 0) return "";
    const h = Math.floor(n / 100);
    const r = n % 100;
    const parts = [];
    if (h > 0) parts.push(`${_ONES[h]} hundred`);
    if (r >= 10 && r <= 19) {
      parts.push(_TEENS[r - 10]);
    } else {
      const t = Math.floor(r / 10);
      const u = r % 10;
      if (t > 0 && u > 0) parts.push(`${_TENS[t]}-${_ONES[u]}`);
      else if (t > 0) parts.push(_TENS[t]);
      else if (u > 0) parts.push(_ONES[u]);
    }
    return parts.join(" ");
  }

  function _intToWords(n) {
    if (n === 0) return "zero";
    if (n < 0) return "minus " + _intToWords(-n);
    const groups = [];
    let tmp = n;
    while (tmp > 0) {
      groups.push(tmp % 1000);
      tmp = Math.floor(tmp / 1000);
    }
    const parts = [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const g = groups[i];
      if (g === 0) continue;
      const txt = _hundredToWords(g);
      const scale = _SCALES[i] || "";
      parts.push(scale ? `${txt} ${scale}` : txt);
    }
    return parts.join(" ");
  }

  function fex_number_to_words(value, currency) {
    const cleaned = String(value || "0").trim().replace(/\s+/g, "").replace(",", ".");
    const num = Number(cleaned);
    if (!Number.isFinite(num)) throw new Error("Invalid number");
    if (currency) {
      const neg = num < 0;
      const abs = Math.abs(num);
      const dollars = Math.floor(abs + 1e-9);
      const cents = Math.round((abs - dollars) * 100);
      const parts = [];
      if (dollars > 0 || cents === 0) {
        parts.push(`${_intToWords(dollars)} ${dollars === 1 ? "dollar" : "dollars"}`);
      }
      if (cents > 0) {
        parts.push(`${_intToWords(cents)} ${cents === 1 ? "cent" : "cents"}`);
      }
      return (neg ? "minus " : "") + parts.join(" and ");
    }
    const intPart = Math.trunc(num);
    const fracStr = cleaned.includes(".") ? cleaned.split(".")[1].replace(/0+$/, "") : "";
    if (!fracStr) return _intToWords(intPart);
    const fracWords = fracStr.split("").map((d) => (d === "0" ? "zero" : _ONES[Number(d)])).join(" ");
    return `${_intToWords(intPart)} point ${fracWords}`;
  }

  function fex_remove_accents(text) {
    return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function fex_replace_newlines(text, opts) {
    const o = opts || {};
    const t = String(text || "");
    const replacement = o.replacement !== undefined ? String(o.replacement) : " ";
    if (o.blank_only) {
      return t.replace(/(\r?\n){2,}/g, "\n");
    }
    return t.replace(/\r?\n/g, replacement);
  }

  const _ROMAN_PAIRS = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];

  function fex_arabic_to_roman(num) {
    const n = parseInt(num, 10);
    if (!Number.isInteger(n) || n < 1 || n > 3999) {
      throw new Error("Enter an integer between 1 and 3999");
    }
    let rem = n;
    let out = "";
    for (const [val, sym] of _ROMAN_PAIRS) {
      while (rem >= val) {
        out += sym;
        rem -= val;
      }
    }
    return out;
  }

  function fex_roman_to_arabic(roman) {
    const s = String(roman || "").trim().toUpperCase();
    if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s) || !s) {
      throw new Error("Invalid Roman numeral");
    }
    const vals = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    for (let i = 0; i < s.length; i++) {
      const curr = vals[s[i]];
      const next = vals[s[i + 1]] || 0;
      total += curr < next ? -curr : curr;
    }
    return total;
  }

  function fex_prime_factorization(n) {
    const num = parseInt(n, 10);
    if (!Number.isInteger(num) || num < 2) {
      throw new Error("Enter an integer greater than or equal to 2");
    }
    const factors = [];
    let rem = num;
    let d = 2;
    while (d * d <= rem) {
      while (rem % d === 0) {
        factors.push(d);
        rem = Math.floor(rem / d);
      }
      d = d === 2 ? 3 : d + 2;
    }
    if (rem > 1) factors.push(rem);

    const powers = {};
    for (const f of factors) powers[f] = (powers[f] || 0) + 1;
    const expression = Object.entries(powers)
      .map(([base, exp]) => (exp > 1 ? `${base}^${exp}` : base))
      .join(" x ");

    const divisors = [];
    for (let i = 1; i * i <= num; i++) {
      if (num % i === 0) {
        divisors.push(i);
        if (i !== num / i) divisors.push(num / i);
      }
    }
    divisors.sort((a, b) => a - b);

    return { number: num, prime: factors.length === 1, factors, expression, divisors };
  }

  function _gcd2(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  function _parseIntList(input) {
    const arr = Array.isArray(input)
      ? input
      : String(input || "").split(/[\s,;]+/).filter(Boolean);
    const nums = arr.map((x) => parseInt(x, 10)).filter((n) => Number.isInteger(n) && n !== 0);
    if (nums.length < 2) throw new Error("Enter at least 2 non-zero integers");
    return nums;
  }

  function fex_gcd(numbers) {
    const nums = _parseIntList(numbers);
    let res = Math.abs(nums[0]);
    for (let i = 1; i < nums.length; i++) res = _gcd2(res, nums[i]);
    return res;
  }

  function fex_lcm(numbers) {
    const nums = _parseIntList(numbers);
    let res = Math.abs(nums[0]);
    for (let i = 1; i < nums.length; i++) {
      const b = Math.abs(nums[i]);
      res = (res / _gcd2(res, b)) * b;
    }
    return res;
  }

  function fex_percentage(mode, a, b) {
    const x = Number(a);
    const y = Number(b);
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error("Invalid numeric values");
    const clean = (v) => Number(v.toPrecision(12));
    if (mode === "part") return clean((x * y) / 100);
    if (mode === "ratio") {
      if (y === 0) throw new Error("Division by zero");
      return clean((x / y) * 100);
    }
    if (mode === "increase") return clean(x + (x * y) / 100);
    if (mode === "decrease") return clean(x - (x * y) / 100);
    if (mode === "change") {
      if (x === 0) throw new Error("Initial value cannot be zero");
      return clean(((y - x) / x) * 100);
    }
    throw new Error("Invalid percentage mode");
  }

  function fex_rule_of_three(a, b, c, inverse) {
    const nA = Number(a);
    const nB = Number(b);
    const nC = Number(c);
    if (!Number.isFinite(nA) || !Number.isFinite(nB) || !Number.isFinite(nC)) {
      throw new Error("Invalid numeric values");
    }
    if (inverse) {
      if (nC === 0) throw new Error("C cannot be zero for inverse proportion");
      return (nA * nB) / nC;
    }
    if (nA === 0) throw new Error("A cannot be zero for direct proportion");
    return (nB * nC) / nA;
  }

  function fex_division_remainder(dividend, divisor) {
    const a = Number(dividend);
    const b = Number(divisor);
    if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) {
      throw new Error("Invalid or zero divisor");
    }
    return {
      integer_quotient: Math.trunc(a / b),
      remainder: a % b,
      exact_quotient: a / b,
    };
  }

  function _posNum(val, label) {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= 0) throw new Error(`${label} must be greater than zero`);
    return n;
  }

  function fex_area_circle(r) {
    const R = _posNum(r, "Radius");
    return { area: Math.PI * R * R, circumference: 2 * Math.PI * R, diameter: 2 * R };
  }

  function fex_area_square(l) {
    const L = _posNum(l, "Side");
    return { area: L * L, perimeter: 4 * L, diagonal: L * Math.SQRT2 };
  }

  function fex_area_rectangle(b, h) {
    const B = _posNum(b, "Base");
    const H = _posNum(h, "Height");
    return { area: B * H, perimeter: 2 * (B + H), diagonal: Math.hypot(B, H) };
  }

  function fex_area_triangle(opts) {
    const o = opts || {};
    if (o.mode === "heron" || (o.a && o.b && o.c)) {
      const a = _posNum(o.a, "Side A");
      const b = _posNum(o.b, "Side B");
      const c = _posNum(o.c, "Side C");
      if (a + b <= c || a + c <= b || b + c <= a) throw new Error("Sides do not form a valid triangle");
      const p = (a + b + c) / 2;
      return { area: Math.sqrt(p * (p - a) * (p - b) * (p - c)), perimeter: a + b + c };
    }
    const B = _posNum(o.base, "Base");
    const H = _posNum(o.height, "Height");
    return { area: (B * H) / 2 };
  }

  function fex_area_pentagon(l, apothem) {
    const L = _posNum(l, "Side");
    const perimeter = 5 * L;
    if (apothem !== undefined && apothem !== null && apothem !== "") {
      const A = _posNum(apothem, "Apothem");
      return { area: (perimeter * A) / 2, perimeter, apothem: A };
    }
    const ap = L / (2 * Math.tan(Math.PI / 5));
    return { area: (5 * L * L) / (4 * Math.tan(Math.PI / 5)), perimeter, apothem: ap };
  }

  function fex_area_hexagon(l) {
    const L = _posNum(l, "Side");
    return { area: (3 * Math.sqrt(3) * L * L) / 2, perimeter: 6 * L };
  }

  function fex_area_regular_polygon(n, l) {
    const N = parseInt(n, 10);
    if (!Number.isInteger(N) || N < 3) throw new Error("Number of sides must be an integer >= 3");
    const L = _posNum(l, "Side");
    const ap = L / (2 * Math.tan(Math.PI / N));
    return { area: (N * L * L) / (4 * Math.tan(Math.PI / N)), perimeter: N * L, apothem: ap };
  }

  function fex_area_rhombus(D, d) {
    const major = _posNum(D, "Major diagonal");
    const minor = _posNum(d, "Minor diagonal");
    return { area: (major * minor) / 2 };
  }

  function fex_area_trapezoid(B, b, h) {
    const major = _posNum(B, "Major base");
    const minor = _posNum(b, "Minor base");
    const H = _posNum(h, "Height");
    return { area: ((major + minor) * H) / 2 };
  }

  function fex_area_parallelogram(b, h) {
    const B = _posNum(b, "Base");
    const H = _posNum(h, "Height");
    return { area: B * H };
  }

  function fex_area_ellipse(a, b) {
    const A = _posNum(a, "Semi-major axis");
    const B = _posNum(b, "Semi-minor axis");
    return { area: Math.PI * A * B };
  }

  function fex_area_annulus(R, r) {
    const outer = _posNum(R, "Outer radius");
    const inner = _posNum(r, "Inner radius");
    if (outer <= inner) throw new Error("Outer radius must be greater than inner radius");
    return { area: Math.PI * (outer * outer - inner * inner) };
  }

  function fex_area_circular_sector(r, angle, unit) {
    const R = _posNum(r, "Radius");
    const ang = _posNum(angle, "Angle");
    const u = String(unit || "degrees").toLowerCase();
    const rad = u === "radians" ? ang : (ang * Math.PI) / 180;
    return { area: 0.5 * R * R * rad, arc_length: R * rad };
  }

  function _parseIsoDate(str) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || "").trim());
    if (!m) throw new Error("Invalid date (use YYYY-MM-DD)");
    const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    if (dt.getUTCFullYear() !== Number(m[1]) || dt.getUTCMonth() !== Number(m[2]) - 1 || dt.getUTCDate() !== Number(m[3])) {
      throw new Error("Non-existent calendar date");
    }
    return dt;
  }

  function _formatIsoDate(dt) {
    return `${dt.getUTCFullYear()}-${_pad(dt.getUTCMonth() + 1, 2)}-${_pad(dt.getUTCDate(), 2)}`;
  }

  function _formatReadableDate(dt) {
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return `${_formatIsoDate(dt)} (${weekdays[dt.getUTCDay()]})`;
  }

  function fex_days_between_dates(date1, date2) {
    const d1 = _parseIsoDate(date1);
    const d2 = _parseIsoDate(date2);
    const diffMs = d2.getTime() - d1.getTime();
    const days = Math.round(diffMs / 86400000);
    const absDays = Math.abs(days);

    const start = d1 <= d2 ? new Date(d1.getTime()) : new Date(d2.getTime());
    const end = d1 <= d2 ? d2 : d1;
    let businessDays = 0;
    const cur = new Date(start.getTime());
    while (cur < end) {
      const dow = cur.getUTCDay();
      if (dow !== 0 && dow !== 6) businessDays++;
      cur.setUTCDate(cur.getUTCDate() + 1);
    }

    return {
      days,
      absolute_days: absDays,
      business_days: businessDays,
      weeks: Number((absDays / 7).toFixed(2)),
      approx_months: Number((absDays / 30.4375).toFixed(2)),
      approx_years: Number((absDays / 365.25).toFixed(2)),
      hours: absDays * 24,
    };
  }

  function _shiftDate(dateStr, opts, sign) {
    const dt = _parseIsoDate(dateStr);
    const o = opts || {};
    const days = parseInt(o.days, 10) || 0;
    const weeks = parseInt(o.weeks, 10) || 0;
    const months = parseInt(o.months, 10) || 0;
    const years = parseInt(o.years, 10) || 0;

    if (o.business_only) {
      let rem = Math.abs(days + weeks * 7);
      const step = sign >= 0 ? 1 : -1;
      while (rem > 0) {
        dt.setUTCDate(dt.getUTCDate() + step);
        const dow = dt.getUTCDay();
        if (dow !== 0 && dow !== 6) rem--;
      }
    } else {
      if (years) dt.setUTCFullYear(dt.getUTCFullYear() + sign * years);
      if (months) dt.setUTCMonth(dt.getUTCMonth() + sign * months);
      if (days || weeks) dt.setUTCDate(dt.getUTCDate() + sign * (days + weeks * 7));
    }
    return { iso: _formatIsoDate(dt), formatted: _formatReadableDate(dt) };
  }

  function fex_add_days_to_date(date, opts) {
    return _shiftDate(date, opts, 1);
  }

  function fex_subtract_days_from_date(date, opts) {
    return _shiftDate(date, opts, -1);
  }

  const exportsMap = {
    fex_generate_cpf,
    fex_validate_cpf,
    fex_generate_cnpj,
    fex_validate_cnpj,
    fex_generate_rg,
    fex_validate_rg,
    fex_generate_cnh,
    fex_validate_cnh,
    fex_generate_pis,
    fex_validate_pis,
    fex_generate_renavam,
    fex_validate_renavam,
    fex_generate_voter_id,
    fex_validate_voter_id,
    fex_generate_certificate,
    fex_validate_certificate,
    fex_generate_state_registration,
    fex_validate_state_registration,
    fex_generate_bank_account,
    fex_validate_bank_account,
    fex_generate_credit_card,
    fex_validate_credit_card,
    fex_generate_license_plate,
    fex_generate_vehicle,
    fex_generate_cep,
    fex_generate_names,
    fex_generate_person,
    fex_generate_company,
    fex_generate_resume,
    fex_generate_fancy_text,
    fex_custom_letters,
    fex_generate_nicknames,
    fex_generate_random_numbers,
    fex_draw_numbers,
    fex_draw_list,
    fex_symbol_catalog,
    fex_generate_svg_image,
    fex_generate_lorem_ipsum,
    fex_generate_password,
    fex_spell_checker,
    fex_alphabetical_order,
    fex_character_counter,
    fex_word_occurrence_counter,
    fex_text_to_html,
    fex_cut_text,
    fex_split_string,
    fex_character_info,
    fex_reverse_text,
    fex_case_converter,
    fex_number_to_words,
    fex_remove_accents,
    fex_replace_newlines,
    fex_arabic_to_roman,
    fex_roman_to_arabic,
    fex_prime_factorization,
    fex_gcd,
    fex_lcm,
    fex_percentage,
    fex_rule_of_three,
    fex_division_remainder,
    fex_area_circle,
    fex_area_square,
    fex_area_rectangle,
    fex_area_triangle,
    fex_area_pentagon,
    fex_area_hexagon,
    fex_area_regular_polygon,
    fex_area_rhombus,
    fex_area_trapezoid,
    fex_area_parallelogram,
    fex_area_ellipse,
    fex_area_annulus,
    fex_area_circular_sector,
    fex_days_between_dates,
    fex_add_days_to_date,
    fex_subtract_days_from_date,
  };

  Object.assign(root, exportsMap);
  if (typeof module !== "undefined" && module.exports) {
    module.exports = exportsMap;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
