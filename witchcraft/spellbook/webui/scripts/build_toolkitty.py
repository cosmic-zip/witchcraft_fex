import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WEBUI_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, ".."))
COMP_DIR = os.path.join(WEBUI_DIR, "components", "toolkitty")

STATES = [
    "", "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS",
    "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
]

STATES_REQUIRED = [u for u in STATES if u]

BANKS = [
    ("001", "001 - Banco do Brasil"),
    ("237", "237 - Bradesco"),
    ("341", "341 - Itau Unibanco"),
    ("104", "104 - Caixa Economica"),
    ("033", "033 - Santander"),
]


def _opts(options, default=None):
    out = []
    for item in options:
        if isinstance(item, tuple):
            val, label = item
        else:
            val = item
            label = item if item else "Random"
        sel = " selected" if default is not None and str(val) == str(default) else ""
        out.append(f'<option value="{val}"{sel}>{label}</option>')
    return "\n".join(out)


def _field_input(name, label, ftype="text", value="", placeholder=""):
    val_attr = f' value="{value}"' if value != "" else ""
    ph_attr = f' placeholder="{placeholder}"' if placeholder else ""
    step_attr = ' step="any"' if ftype == "number" else ""
    return (
        f'<div class="tk-field">'
        f'<label class="tk-label" for="tk_{name}">{label}</label>'
        f'<input class="tk-input" id="tk_{name}" name="{name}" type="{ftype}"{val_attr}{ph_attr}{step_attr}>'
        f'</div>'
    )


def _field_select(name, label, options, default=None, extra_attr=""):
    extra = f" {extra_attr}" if extra_attr else ""
    return (
        f'<div class="tk-field">'
        f'<label class="tk-label" for="tk_{name}">{label}</label>'
        f'<select class="tk-select" id="tk_{name}" name="{name}"{extra}>\n{_opts(options, default)}\n</select>'
        f'</div>'
    )


def _field_textarea(name, label, placeholder="", value=""):
    ph_attr = f' placeholder="{placeholder}"' if placeholder else ""
    return (
        f'<div class="tk-field">'
        f'<label class="tk-label" for="tk_{name}">{label}</label>'
        f'<textarea class="tk-textarea" id="tk_{name}" name="{name}"{ph_attr}>{value}</textarea>'
        f'</div>'
    )


def _field_checkbox(name, label, checked=True):
    chk = " checked" if checked else ""
    return (
        f'<label class="tk-field-inline">'
        f'<input type="checkbox" id="tk_{name}" name="{name}"{chk}>'
        f'<span>{label}</span>'
        f'</label>'
    )


def _wrap_tool(slug, title, desc, form_body, submit_label="Run", extra_actions="", extra_after=""):
    extra_act_line = f"\n      {extra_actions}" if extra_actions else ""
    extra_after_line = f"\n  {extra_after}" if extra_after else ""
    return f"""<div class="tk-tool" data-tk-tool="{slug}">
  <header class="tk-tool-header">
    <h2 class="tk-tool-title">{title}</h2>
    <p class="tk-tool-desc">{desc}</p>
  </header>
  <form class="tk-form">
    {form_body}
    <div class="tk-actions">
      <button type="submit" class="tk-btn">{submit_label}</button>
      <button type="reset" class="tk-btn tk-btn-sec">Clear</button>{extra_act_line}
    </div>
  </form>{extra_after_line}
  <div class="tk-result-box">
    <div class="tk-result-bar">
      <span class="tk-result-label">OUTPUT</span>
      <div class="tk-actions">
        <span class="tk-copy-status" data-tk-copy-status></span>
        <button type="button" class="tk-btn tk-btn-sec" data-tk-copy>Copy</button>
        <button type="button" class="tk-btn tk-btn-sec" data-tk-download-txt>Download .txt</button>
      </div>
    </div>
    <pre class="tk-output" data-tk-output></pre>
  </div>
</div>
"""


def _row(*items):
    return '<div class="tk-row">\n' + "\n".join(items) + "\n</div>"


GROUPS = [
    {
        "section": "Computing",
        "groups": [
            {
                "id": "generators",
                "title": "Generators",
                "open": True,
                "tools": [
                    ("certificate_generator", "Certificate Generator", "Generates a valid 32-digit CNJ certificate registration number with check digits.", "Generate",
                     _row(_field_select("type", "Type", [("birth", "Birth"), ("marriage", "Marriage"), ("death", "Death")], "birth"),
                          _field_input("count", "Count", "number", "1")) + _field_checkbox("formatted", "Formatted", True), "", ""),
                    ("cnh_generator", "CNH Generator", "Generates a valid 11-digit Brazilian driver license (CNH) number.", "Generate",
                     _row(_field_input("count", "Count", "number", "1")), "", ""),
                    ("bank_account_generator", "Bank Account Generator", "Generates valid branch and account check digits per bank.", "Generate",
                     _row(_field_select("bank", "Bank", [("", "Random")] + BANKS, "")), "", ""),
                    ("cpf_generator", "CPF Generator", "Generates a valid Brazilian CPF number with official check digits.", "Generate",
                     _row(_field_select("state", "State (UF)", STATES, ""), _field_input("count", "Count", "number", "1")) + _field_checkbox("formatted", "Formatted", True), "", ""),
                    ("resume_generator", "Resume Generator", "Generates a structured plain-text resume ready to copy or download.", "Generate Resume",
                     _row(_field_input("name", "Full Name", "text", "", "e.g. Alice Carter"), _field_input("role", "Target Role", "text", "", "e.g. Security Engineer")) +
                     _row(_field_input("email", "Email", "text", "", "alice@example.com"), _field_input("phone", "Phone", "text", "", "+1 (555) 010-9900"), _field_input("location", "Location", "text", "", "Austin, TX")) +
                     _field_textarea("objective", "Objective", "Career objective...") +
                     _field_textarea("summary", "Professional Summary", "Summary of qualifications...") +
                     _field_textarea("experience", "Experience", "Company - Role (Period)...") +
                     _field_textarea("education", "Education", "Institution - Degree (Year)...") +
                     _field_textarea("skills", "Skills", "Python, Linux, Networking, Security..."), "", ""),
                    ("fancy_text_generator", "Fancy Text Generator", "Converts text into Unicode styles (bold, italic, monospace, fraktur, fullwidth, upside-down).", "Convert",
                     _field_input("text", "Text", "text", "WitchcraftFEX", "Enter text"), "", ""),
                    ("nickname_generator", "Nickname Generator", "Generates nickname and handle combinations.", "Generate",
                     _row(_field_input("base", "Base Word (optional)", "text", "", "e.g. cosmic"), _field_input("count", "Count", "number", "10")), "", ""),
                    ("name_generator", "Name Generator", "Generates full random names.", "Generate",
                     _row(_field_select("gender", "Gender", [("random", "Random"), ("m", "Male"), ("f", "Female")], "random"),
                          _field_input("count", "Count", "number", "10")), "", ""),
                    ("random_number_generator", "Random Number Generator", "Generates random integers within a custom range.", "Generate",
                     _row(_field_input("min", "Minimum", "number", "1"), _field_input("max", "Maximum", "number", "100"), _field_input("count", "Count", "number", "10")) +
                     _row(_field_checkbox("allow_duplicates", "Allow duplicates", True), _field_checkbox("sort", "Sort output", False)), "", ""),
                    ("pis_generator", "PIS/PASEP Generator", "Generates a valid 11-digit PIS/PASEP number.", "Generate",
                     _row(_field_input("count", "Count", "number", "1")) + _field_checkbox("formatted", "Formatted", True), "", ""),
                    ("renavam_generator", "RENAVAM Generator", "Generates a valid 11-digit RENAVAM vehicle code.", "Generate",
                     _row(_field_input("count", "Count", "number", "1")), "", ""),
                    ("vehicle_generator", "Vehicle Generator", "Generates complete synthetic vehicle data (make, model, year, color, RENAVAM, plate, VIN).", "Generate",
                     _row(_field_select("format", "Plate Format", [("mercosul", "Mercosul (AAA0A00)"), ("legacy", "Legacy (AAA-0000)")], "mercosul")), "", ""),
                    ("license_plate_generator", "License Plate Generator", "Generates vehicle license plates in Mercosul or legacy format.", "Generate",
                     _row(_field_select("format", "Format", [("mercosul", "Mercosul"), ("legacy", "Legacy")], "mercosul"), _field_input("count", "Count", "number", "5")) +
                     _field_checkbox("formatted", "Hyphen for legacy format", True), "", ""),
                    ("symbols_to_copy", "Symbols to Copy", "Local Unicode symbol catalog with click-to-copy.", "Filter",
                     _row(_field_select("category", "Category", [("all", "All"), ("arrows", "Arrows"), ("math", "Math"), ("currency", "Currency"), ("punctuation", "Punctuation"), ("blocks", "Blocks/Box"), ("geometric", "Geometric")], "all", 'data-tk-symbol-cat')),
                     "", '<div data-tk-symbols></div>'),
                    ("cnpj_generator", "CNPJ Generator", "Generates a valid 14-digit Brazilian CNPJ number.", "Generate",
                     _row(_field_input("count", "Count", "number", "1")) + _field_checkbox("formatted", "Formatted", True), "", ""),
                    ("cep_generator", "CEP Generator", "Generates a valid postal code (CEP) per state range with synthetic address.", "Generate",
                     _row(_field_select("state", "State (UF)", STATES, "")) + _field_checkbox("formatted", "With hyphen", True), "", ""),
                    ("rg_generator", "RG Generator", "Generates a valid SSP-SP RG number with mod-11 check digit.", "Generate",
                     _row(_field_input("count", "Count", "number", "1")) + _field_checkbox("formatted", "Formatted", True), "", ""),
                    ("state_registration_generator", "State Registration (IE) Generator", "Generates a valid State Registration (IE) number for the selected state.", "Generate",
                     _row(_field_select("state", "State (UF)", STATES_REQUIRED, "SP"), _field_input("count", "Count", "number", "1")) +
                     _field_checkbox("formatted", "Formatted", True), "", ""),
                    ("voter_id_generator", "Voter ID Generator", "Generates a valid 12-digit Brazilian Voter ID (TSE).", "Generate",
                     _row(_field_select("state", "State (UF)", STATES + ["ZZ"], ""), _field_input("count", "Count", "number", "1")) +
                     _field_checkbox("formatted", "With spaces", True), "", ""),
                    ("credit_card_generator", "Credit Card Generator", "Generates a Luhn-valid credit card number with CVV and expiration date.", "Generate",
                     _row(_field_select("brand", "Brand", [("visa", "Visa"), ("mastercard", "Mastercard"), ("amex", "American Express"), ("elo", "Elo"), ("hipercard", "Hipercard"), ("discover", "Discover")], "visa")) +
                     _field_checkbox("formatted", "With spaces", True), "", ""),
                    ("person_generator", "Person Generator", "Generates a complete synthetic person profile with valid CPF, RG, address, and contact info.", "Generate",
                     _row(_field_select("gender", "Gender", [("random", "Random"), ("m", "Male"), ("f", "Female")], "random"),
                          _field_select("state", "State (UF)", STATES, "")), "", ""),
                    ("company_generator", "Company Generator", "Generates a synthetic company profile with valid CNPJ and State Registration (IE).", "Generate",
                     _row(_field_select("state", "State (UF)", STATES, "")), "", ""),
                    ("image_generator", "Image Generator", "Generates local placeholder images (SVG and Canvas PNG export).", "Generate Image",
                     _row(_field_input("width", "Width (px)", "number", "400"), _field_input("height", "Height (px)", "number", "240")) +
                     _row(_field_input("bg_color", "Background Color", "text", "#111111"), _field_input("text_color", "Text Color", "text", "#1fff00"), _field_input("text", "Label Text", "text", "400x240")),
                     '<button type="button" class="tk-btn tk-btn-sec" data-tk-download-svg>Download SVG</button>'
                     '<button type="button" class="tk-btn tk-btn-sec" data-tk-download-png>Download PNG</button>',
                     '<div class="tk-preview-box" data-tk-preview></div>'),
                    ("lorem_ipsum_generator", "Lorem Ipsum Generator", "Generates placeholder text by paragraphs, sentences, or words.", "Generate",
                     _row(_field_select("unit", "Unit", [("paragraphs", "Paragraphs"), ("sentences", "Sentences"), ("words", "Words")], "paragraphs"),
                          _field_input("count", "Count", "number", "3")), "", ""),
                    ("password_generator", "Password Generator", "Generates strong random passwords locally.", "Generate",
                     _row(_field_input("length", "Length", "number", "16"), _field_input("count", "Count", "number", "5")) +
                     _row(_field_checkbox("uppercase", "Uppercase", True), _field_checkbox("lowercase", "Lowercase", True),
                          _field_checkbox("numbers", "Numbers", True), _field_checkbox("symbols", "Symbols", True)), "", ""),
                    ("number_drawer", "Number Drawer", "Draws unique random numbers from a range or items from a list.", "Draw",
                     _row(_field_select("mode", "Mode", [("numbers", "Number Range"), ("list", "Item List (1 per line)")], "numbers"),
                          _field_input("count", "Draw Count", "number", "6")) +
                     _row(_field_input("min", "Minimum", "number", "1"), _field_input("max", "Maximum", "number", "60")) +
                     _row(_field_checkbox("allow_duplicates", "Allow duplicates", False), _field_checkbox("sort", "Sort output", True)) +
                     _field_textarea("list", "List (used in List mode)", "Item 1\nItem 2\nItem 3"), "", ""),
                ],
            },
            {
                "id": "validators",
                "title": "Validators",
                "open": False,
                "tools": [
                    ("credit_card_validator", "Credit Card Validator", "Validates a credit card number using Luhn checksum and detects the brand.", "Validate",
                     _field_input("value", "Card Number", "text", "", "e.g. 4532 0151 1283 0366"), "", ""),
                    ("bank_account_validator", "Bank Account Validator", "Validates branch and account check digits for supported banks.", "Validate",
                     _row(_field_select("bank", "Bank", BANKS, "001"), _field_input("operation", "Operation (Caixa)", "text", "001")) +
                     _row(_field_input("branch", "Branch", "text", "", "e.g. 1234-5"), _field_input("account", "Account", "text", "", "e.g. 00123456-7")), "", ""),
                    ("certificate_validator", "Certificate Validator", "Validates a 32-digit CNJ certificate registration number.", "Validate",
                     _field_input("value", "Certificate Number", "text", "", "32 digits"), "", ""),
                    ("cnh_validator", "CNH Validator", "Validates an 11-digit CNH driver license number.", "Validate",
                     _field_input("value", "CNH Number", "text", "", "11 digits"), "", ""),
                    ("cnpj_validator", "CNPJ Validator", "Validates a CNPJ number with or without punctuation.", "Validate",
                     _field_input("value", "CNPJ", "text", "", "00.000.000/0001-00"), "", ""),
                    ("cpf_validator", "CPF Validator", "Validates a CPF number with or without punctuation.", "Validate",
                     _field_input("value", "CPF", "text", "", "000.000.000-00"), "", ""),
                    ("pis_validator", "PIS/PASEP Validator", "Validates an 11-digit PIS/PASEP/NIT number.", "Validate",
                     _field_input("value", "PIS/PASEP", "text", "", "000.00000.00-0"), "", ""),
                    ("renavam_validator", "RENAVAM Validator", "Validates a 9-digit or 11-digit RENAVAM code.", "Validate",
                     _field_input("value", "RENAVAM", "text", "", "11 digits"), "", ""),
                    ("rg_validator", "RG Validator", "Validates an SSP-SP RG number (9 chars, check digit 0-9 or X).", "Validate",
                     _field_input("value", "RG", "text", "", "00.000.000-0"), "", ""),
                    ("voter_id_validator", "Voter ID Validator", "Validates a 12-digit Brazilian Voter ID (TSE).", "Validate",
                     _field_input("value", "Voter ID", "text", "", "0000 0000 0000"), "", ""),
                    ("state_registration_validator", "State Registration (IE) Validator", "Validates a State Registration (IE) number for the selected state.", "Validate",
                     _row(_field_select("state", "State (UF)", STATES_REQUIRED, "SP"), _field_input("value", "State Registration (IE)", "text", "", "IE number")), "", ""),
                ],
            },
            {
                "id": "strings",
                "title": "String Functions",
                "open": False,
                "tools": [
                    ("spell_checker", "Spell Checker", "Fixes common typos, normalizes spacing, and suggests corrections via Levenshtein distance locally.", "Check",
                     _field_textarea("text", "Text", "Enter text to check..."), "", ""),
                    ("alphabetical_order", "Alphabetical Order", "Sorts lines or comma-separated items alphabetically.", "Sort",
                     _row(_field_select("order", "Order", [("asc", "Ascending (A-Z)"), ("desc", "Descending (Z-A)")], "asc"),
                          _field_select("separator", "Separator", [("line", "Newline"), ("comma", "Comma")], "line")) +
                     _row(_field_checkbox("remove_duplicates", "Remove duplicates", False), _field_checkbox("case_sensitive", "Case sensitive", False)) +
                     _field_textarea("text", "Items", "One item per line..."), "", ""),
                    ("character_counter", "Character Counter", "Counts characters (with/without spaces), words, lines, paragraphs, and UTF-8 bytes.", "Count",
                     _field_textarea("text", "Text", "Type or paste text..."), "", ""),
                    ("word_occurrence_counter", "Word Occurrence Counter", "Counts occurrences of a target word and ranks top word frequencies.", "Count",
                     _row(_field_input("word", "Target Word (optional)", "text", "", "e.g. system")) +
                     _field_checkbox("case_sensitive", "Case sensitive", False) +
                     _field_textarea("text", "Text", "Paste text here..."), "", ""),
                    ("text_to_html", "Text to HTML Converter", "Converts plain text to escaped HTML (&lt;p&gt;/&lt;br&gt;) or converts HTML back to plain text.", "Convert",
                     _row(_field_select("mode", "Mode", [("text_to_html", "Text -&gt; HTML"), ("html_to_text", "HTML -&gt; Text")], "text_to_html")) +
                     _field_checkbox("wrap_paragraphs", "Wrap blocks in &lt;p&gt;", True) +
                     _field_textarea("text", "Input", "Enter text or HTML..."), "", ""),
                    ("cut_text", "Cut Text", "Slices a substring by start and end index (full text or per line).", "Cut",
                     _row(_field_input("start", "Start Index", "number", "0"), _field_input("end", "End Index (empty = end)", "number", "")) +
                     _field_checkbox("per_line", "Apply per line", False) +
                     _field_textarea("text", "Text", "Enter text..."), "", ""),
                    ("split_string", "Split String", "Splits text by delimiter or fixed chunk length.", "Split",
                     _row(_field_select("mode", "Mode", [("delimiter", "By Delimiter"), ("chunk", "By Fixed Size")], "delimiter"),
                          _field_input("delimiter", "Delimiter", "text", ","), _field_input("size", "Chunk Size", "number", "10")) +
                     _field_checkbox("trim", "Trim whitespace", True) +
                     _field_textarea("text", "Text", "item1, item2, item3"), "", ""),
                    ("character_info", "Character Info", "Displays decimal code, Unicode (U+XXXX), binary, and HTML entity for each character.", "Inspect",
                     _field_input("text", "Text / Characters", "text", "ABC123", "Enter characters"), "", ""),
                    ("reverse_text", "Reverse Text", "Reverses characters, word order, or line order.", "Reverse",
                     _row(_field_select("mode", "Mode", [("characters", "Characters"), ("words", "Words"), ("lines", "Lines")], "characters")) +
                     _field_textarea("text", "Text", "Enter text..."), "", ""),
                    ("custom_letters", "Custom Letters", "Applies ASCII frames, leetspeak, and Unicode styles to text.", "Generate",
                     _row(_field_input("text", "Text", "text", "Witchcraft"),
                          _field_select("style", "Style", [("all", "All"), ("box", "Box"), ("brackets", "Brackets"), ("slashes", "Slashes"), ("ascii_banner", "Banner"), ("leet", "Leet"), ("bold", "Bold"), ("monospace", "Monospace"), ("fullwidth", "Fullwidth")], "all")), "", ""),
                    ("case_converter", "Uppercase &amp; Lowercase", "Converts text case (UPPER, lower, Title, Sentence, Alternating, camelCase, snake_case, kebab-case).", "Convert",
                     _row(_field_select("mode", "Format", [("upper", "UPPERCASE"), ("lower", "lowercase"), ("title", "Title Case"), ("sentence", "Sentence case"), ("alternating", "AlTeRnAtInG"), ("camel", "camelCase"), ("snake", "snake_case"), ("kebab", "kebab-case")], "upper")) +
                     _field_textarea("text", "Text", "Enter text..."), "", ""),
                    ("number_to_words", "Number to Words", "Spells out integers, decimals, or currency amounts in English words.", "Convert",
                     _row(_field_input("value", "Number", "text", "1234.56", "e.g. 1234.56")) +
                     _field_checkbox("currency", "Currency format (USD)", False), "", ""),
                    ("remove_accents", "Remove Accents", "Strips accents and diacritics while preserving base letters.", "Strip Accents",
                     _field_textarea("text", "Text", "Enter accented text..."), "", ""),
                    ("newline_replacer", "Remove or Replace \\n", "Removes line breaks, replaces them with a delimiter, or collapses blank lines.", "Process",
                     _row(_field_input("replacement", "Replace \\n with", "text", " ", "e.g. space, comma, or empty")) +
                     _field_checkbox("blank_only", "Collapse extra blank lines only", False) +
                     _field_textarea("text", "Text", "Line 1\nLine 2\nLine 3"), "", ""),
                ],
            },
        ],
    },
    {
        "section": "Math",
        "groups": [
            {
                "id": "calculators",
                "title": "Online Calculators",
                "open": False,
                "tools": [
                    ("roman_numerals", "Roman Numerals Converter", "Converts between Arabic numbers (1-3999) and Roman numerals.", "Convert",
                     _row(_field_select("mode", "Direction", [("arabic_to_roman", "Arabic -> Roman"), ("roman_to_arabic", "Roman -> Arabic")], "arabic_to_roman"),
                          _field_input("value", "Value", "text", "2026", "e.g. 2026 or MMXXVI")), "", ""),
                    ("prime_factorization", "Prime Factorization", "Decomposes an integer into prime factors and lists all divisors.", "Factorize",
                     _field_input("number", "Integer (>= 2)", "number", "360"), "", ""),
                    ("gcd", "GCD", "Computes the Greatest Common Divisor of 2 or more integers.", "Calculate GCD",
                     _field_input("numbers", "Numbers (comma or space separated)", "text", "24, 36, 60"), "", ""),
                    ("lcm", "LCM", "Computes the Least Common Multiple of 2 or more integers.", "Calculate LCM",
                     _field_input("numbers", "Numbers (comma or space separated)", "text", "4, 6, 8"), "", ""),
                    ("percentage", "Percentage", "Calculates percentages, ratios, increases, decreases, and percent change.", "Calculate",
                     _row(_field_select("mode", "Operation", [("part", "A% of B"), ("ratio", "A is what % of B"), ("increase", "Increase A by B%"), ("decrease", "Decrease A by B%"), ("change", "% change from A to B")], "part"),
                          _field_input("a", "Value A", "number", "25"), _field_input("b", "Value B", "number", "200")), "", ""),
                    ("rule_of_three", "Rule of Three", "Solves A -> B :: C -> X (direct or inverse proportion).", "Solve X",
                     _row(_field_input("a", "A", "number", "2"), _field_input("b", "B", "number", "10"), _field_input("c", "C", "number", "5")) +
                     _field_checkbox("inverse", "Inverse proportion", False), "", ""),
                    ("division_remainder", "Division Remainder", "Calculates integer quotient, modulo remainder, and exact quotient.", "Calculate",
                     _row(_field_input("dividend", "Dividend", "number", "17"), _field_input("divisor", "Divisor", "number", "5")), "", ""),
                ],
            },
            {
                "id": "areas",
                "title": "Area Calculators",
                "open": False,
                "tools": [
                    ("area_circle", "Circle Area", "Calculates area, circumference, and diameter of a circle.", "Calculate",
                     _field_input("radius", "Radius (r)", "number", "10"), "", ""),
                    ("area_square", "Square Area", "Calculates area, perimeter, and diagonal of a square.", "Calculate",
                     _field_input("side", "Side (l)", "number", "5"), "", ""),
                    ("area_rectangle", "Rectangle Area", "Calculates area, perimeter, and diagonal of a rectangle.", "Calculate",
                     _row(_field_input("base", "Base (b)", "number", "8"), _field_input("height", "Height (h)", "number", "4")), "", ""),
                    ("area_triangle", "Triangle Area", "Calculates area using base x height or 3 sides (Heron's formula).", "Calculate",
                     _row(_field_select("mode", "Formula", [("base_height", "Base x Height / 2"), ("heron", "3 Sides (Heron)")], "base_height")) +
                     _row(_field_input("base", "Base", "number", "10"), _field_input("height", "Height", "number", "6")) +
                     _row(_field_input("a", "Side A (Heron)", "number", ""), _field_input("b", "Side B (Heron)", "number", ""), _field_input("c", "Side C (Heron)", "number", "")), "", ""),
                    ("area_pentagon", "Pentagon Area", "Calculates regular pentagon area (side + optional apothem).", "Calculate",
                     _row(_field_input("side", "Side (l)", "number", "6"), _field_input("apothem", "Apothem (optional)", "number", "")), "", ""),
                    ("area_hexagon", "Hexagon Area", "Calculates area and perimeter of a regular hexagon.", "Calculate",
                     _field_input("side", "Side (l)", "number", "6"), "", ""),
                    ("area_regular_polygon", "Regular Polygon Area", "Calculates area, perimeter, and apothem of an N-sided regular polygon.", "Calculate",
                     _row(_field_input("sides", "Number of Sides (N >= 3)", "number", "8"), _field_input("side_length", "Side Length", "number", "5")), "", ""),
                    ("area_rhombus", "Rhombus Area", "Calculates rhombus area: (D x d) / 2.", "Calculate",
                     _row(_field_input("major_diagonal", "Major Diagonal (D)", "number", "10"), _field_input("minor_diagonal", "Minor Diagonal (d)", "number", "6")), "", ""),
                    ("area_trapezoid", "Trapezoid Area", "Calculates trapezoid area: ((B + b) x h) / 2.", "Calculate",
                     _row(_field_input("major_base", "Major Base (B)", "number", "10"), _field_input("minor_base", "Minor Base (b)", "number", "6"), _field_input("height", "Height (h)", "number", "4")), "", ""),
                    ("area_parallelogram", "Parallelogram Area", "Calculates parallelogram area: base x height.", "Calculate",
                     _row(_field_input("base", "Base (b)", "number", "8"), _field_input("height", "Height (h)", "number", "5")), "", ""),
                    ("area_ellipse", "Ellipse Area", "Calculates ellipse area: pi x a x b.", "Calculate",
                     _row(_field_input("a", "Semi-major Axis (a)", "number", "5"), _field_input("b", "Semi-minor Axis (b)", "number", "3")), "", ""),
                    ("area_annulus", "Annulus Area", "Calculates circular ring (annulus) area: pi x (R^2 - r^2).", "Calculate",
                     _row(_field_input("outer_radius", "Outer Radius (R)", "number", "10"), _field_input("inner_radius", "Inner Radius (r)", "number", "6")), "", ""),
                    ("area_circular_sector", "Circular Sector Area", "Calculates area and arc length of a circular sector.", "Calculate",
                     _row(_field_input("radius", "Radius (r)", "number", "10"), _field_input("angle", "Angle", "number", "90"),
                          _field_select("unit", "Unit", [("degrees", "Degrees"), ("radians", "Radians")], "degrees")), "", ""),
                ],
            },
            {
                "id": "dates",
                "title": "Date &amp; Time",
                "open": False,
                "tools": [
                    ("days_between_dates", "Days Between Dates", "Calculates difference in days, business days, weeks, months, years, and hours.", "Calculate",
                     _row(_field_input("date1", "Start Date", "date", "2026-01-01"), _field_input("date2", "End Date", "date", "2026-12-31")), "", ""),
                    ("add_days_to_date", "Add Days to Date", "Adds days, weeks, months, or years to a date.", "Add",
                     _row(_field_input("date", "Base Date", "date", "2026-11-25"), _field_input("days", "Days", "number", "30")) +
                     _row(_field_input("weeks", "Weeks", "number", "0"), _field_input("months", "Months", "number", "0"), _field_input("years", "Years", "number", "0")) +
                     _field_checkbox("business_only", "Count business days only", False), "", ""),
                    ("subtract_days_from_date", "Subtract Days from Date", "Subtracts days, weeks, months, or years from a date.", "Subtract",
                     _row(_field_input("date", "Base Date", "date", "2026-11-25"), _field_input("days", "Days", "number", "30")) +
                     _row(_field_input("weeks", "Weeks", "number", "0"), _field_input("months", "Months", "number", "0"), _field_input("years", "Years", "number", "0")) +
                     _field_checkbox("business_only", "Count business days only", False), "", ""),
                ],
            },
        ],
    },
]


def build():
    os.makedirs(COMP_DIR, exist_ok=True)
    for fname in os.listdir(COMP_DIR):
        if fname.endswith(".html"):
            os.remove(os.path.join(COMP_DIR, fname))

    sidebar_blocks = []
    tool_count = 0

    for sec in GROUPS:
        sidebar_blocks.append(f'      <div class="tk-section-label">{sec["section"]}</div>')
        for grp in sec["groups"]:
            open_cls = " is-open" if grp["open"] else ""
            btns = []
            for slug, title, desc, submit_label, form_body, extra_actions, extra_after in grp["tools"]:
                tool_count += 1
                comp_html = _wrap_tool(slug, title, desc, form_body, submit_label, extra_actions, extra_after)
                with open(os.path.join(COMP_DIR, f"{slug}.html"), "w", encoding="utf-8") as f:
                    f.write(comp_html)

                btns.append(
                    f'          <button type="button" class="tk-nav-btn" '
                    f'hx-get="components/toolkitty/{slug}.html" '
                    f'hx-target="#tk-main" hx-swap="innerHTML">{title}</button>'
                )

            sidebar_blocks.append(
                f'      <div class="tk-group">\n'
                f'        <button type="button" class="tk-group-btn">{grp["title"]} ({len(grp["tools"])})</button>\n'
                f'        <div class="tk-group-list{open_cls}">\n'
                + "\n".join(btns)
                + "\n        </div>\n      </div>"
            )

    welcome_html = f"""<div class="tk-tool">
  <header class="tk-tool-header">
    <h2 class="tk-tool-title">ToolKitty // WitchcraftFEX</h2>
    <p class="tk-tool-desc">Local suite of {tool_count} computing, validation, string, math, and date tools. Select a tool from the sidebar.</p>
  </header>
  <div class="tk-welcome-grid">
    <div class="tk-welcome-card">
      <h3>Generators (26)</h3>
      <p>CPF, CNPJ, RG, CNH, PIS, RENAVAM, CNJ Certificates, IE, Voter ID, Bank Accounts, Luhn Cards, People, Companies, Vehicles, Plates, Images, Passwords, and more.</p>
    </div>
    <div class="tk-welcome-card">
      <h3>Validators (11)</h3>
      <p>Check-digit validation for CPF, CNPJ, RG, CNH, PIS, RENAVAM, Certificates, Voter ID, State Registration, Bank Accounts, and Credit Cards.</p>
    </div>
    <div class="tk-welcome-card">
      <h3>String Functions (14)</h3>
      <p>Local spell checker, alphabetical sort, counters, HTML escape, slice, split, Unicode inspector, reverse, case conversion, number to words, and accent removal.</p>
    </div>
    <div class="tk-welcome-card">
      <h3>Math &amp; Dates (23)</h3>
      <p>Roman numerals, prime factorization, GCD, LCM, percentage, rule of three, remainder, 13 geometric area calculators, and date/business-day operations.</p>
    </div>
  </div>
</div>
"""
    with open(os.path.join(COMP_DIR, "welcome.html"), "w", encoding="utf-8") as f:
        f.write(welcome_html)

    index_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ToolKitty</title>
  <link rel="stylesheet" href="assets/ui.css">
  <link rel="stylesheet" href="assets/toolkitty.css?v=2">
  <script src="assets/ui.js"></script>
  <script src="assets/toolkitty_logic.js?v=2"></script>
  <script src="assets/toolkitty_ui.js?v=2"></script>
</head>
<body class="tk-body">
  <div class="tk-shell">
    <aside class="tk-sidebar">
      <div class="tk-brand">
        <span class="tk-brand-title">TOOLKITTY</span>
        <span class="tk-brand-sub">{tool_count} local tools</span>
      </div>
      <div class="tk-search-wrap">
        <input type="text" id="tk-search" class="tk-search" placeholder="Filter tools...">
      </div>
""" + "\n".join(sidebar_blocks) + """
    </aside>
    <main id="tk-main" class="tk-main" hx-get="components/toolkitty/welcome.html" hx-trigger="load" hx-swap="innerHTML"></main>
  </div>
</body>
</html>
"""
    with open(os.path.join(WEBUI_DIR, "toolkitty.html"), "w", encoding="utf-8") as f:
        f.write(index_html)

    print(f"Generated toolkitty.html and {tool_count} components in {COMP_DIR}")


if __name__ == "__main__":
    build()
