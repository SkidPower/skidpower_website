from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

import pdfplumber
from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets" / "fittings"
OUTPUT = ROOT / "lib" / "generated-fitting-dimensions.json"

PDF_PREFIXES = {
    "S102": "SK4",
    "S108": "SKC",
    "S39F": "SKAF",
    "S39M": "SKAM",
    "S62": "SK6",
    "S63": "SK6R",
    "S64": "SK3",
    "S65": "SK9",
    "S66": "SK7",
    "S67": "SKR",
    "S68W": "SK1-CH",
    "S69": "SK2",
    "S70": "SK8",
    "S72C": "SKTTM",
    "S74": "SK61",
    "S74F": "SK71",
    "S74M": "SK11",
}

DUAL_SYSTEM_CODES = {
    "S102", "S108", "S121", "S39F", "S39M", "S60", "S61",
    "S62", "S63", "S64", "S64R", "S65", "S66", "S67", "S68W", "S69",
    "S70", "S71C", "S72C", "S74", "S74F", "S74M", "S75",
}


def lines(value: object) -> list[str]:
    if value is None:
        return []
    return [part.strip() for part in str(value).replace("\u3000", " ").splitlines() if part.strip()]


def is_unit_marker(value: str) -> bool:
    compact = re.sub(r"[\s()（）]", "", value).lower()
    return bool(compact) and bool(
        re.fullmatch(r"(?:(?:in|mm|npt|bsp|bspt|unf)/?)+", compact)
    )


def distribute(value: object, count: int) -> list[str]:
    values = [part for part in lines(value) if not is_unit_marker(part)]
    if not values:
        return [""] * count
    if len(values) == 1:
        return values * count
    if len(values) == count:
        return values
    if len(values) % count == 0:
        size = len(values) // count
        return [" / ".join(values[index * size : (index + 1) * size]) for index in range(count)]
    return (values + [""] * count)[:count]


def clean_header(value: str, index: int) -> str:
    if index == 0:
        return "SKU"
    compact = " ".join(lines(value))
    compact = re.sub(r"\bOrder\b|\binformation\b", "", compact, flags=re.I).strip()
    compact = compact.replace("（", "(").replace("）", ")")
    match = re.match(r"([A-Za-z][A-Za-z0-9 ]*|Hole Size)", compact)
    return (match.group(1).strip() if match else compact) or f"C{index}"


def unit_mode(value: str) -> str:
    compact = value.lower().replace("（", "(").replace("）", ")")
    has_in = bool(re.search(r"\bin\b", compact))
    has_mm = bool(re.search(r"\bmm\b", compact))
    if has_in and has_mm:
        return "paired"
    if has_in:
        return "imperial"
    if has_mm:
        return "metric"
    return "none"


def normalize_imperial(value: str) -> str:
    value = value.strip().replace('"', "")
    match = re.fullmatch(r"(\d+)/(\d+)", value)
    if not match:
        return value

    numerator_text, denominator_text = match.groups()
    numerator = int(numerator_text)
    denominator = int(denominator_text)
    if numerator < denominator:
        return value

    # SK-LOK tables compact mixed fractions: 11/4 means 1 1/4,
    # 111/16 means 1 11/16, and 21/8 means 2 1/8.
    for split_at in range(1, len(numerator_text)):
        whole = int(numerator_text[:split_at])
        fraction = int(numerator_text[split_at:])
        if whole > 0 and 0 < fraction < denominator:
            return f"{whole} {fraction}/{denominator}"
    return value


def value_for_system(value: str, mode: str, system: str) -> str:
    compact = " ".join(value.replace('"', "").split())
    if not compact:
        return ""
    if mode != "paired":
        return normalize_imperial(compact) if system == "imperial" else compact

    parts = compact.split()
    if len(parts) < 2:
        return normalize_imperial(compact) if system == "imperial" else compact
    if system == "metric":
        return parts[-1]
    return normalize_imperial(" ".join(parts[:-1]))


def canonical_code(source: str, code: str) -> str:
    prefix = PDF_PREFIXES[code]
    cleaned = source.strip().lstrip("-")
    if cleaned.upper().startswith(prefix.upper()):
        cleaned = code + cleaned[len(prefix) :]
    return cleaned.replace("--", "-")


def parse_pdf(code: str, path: Path) -> dict[str, dict[str, object]]:
    result: dict[str, dict[str, object]] = {}
    system_modes: dict[str, list[str]] = {}
    with pdfplumber.open(path) as pdf:
        tables = [table for page in pdf.pages for table in page.extract_tables()]
        page_text = "\n".join(page.extract_text() or "" for page in pdf.pages)

    for table in tables:
        data_rows = [
            index
            for index, row in enumerate(table)
            if row and any("-SK" in str(cell or "").upper() for cell in row)
        ]
        if not data_rows:
            continue

        first_data = data_rows[0]
        code_column = next(
            index
            for index in range(len(table[first_data]))
            if "-SK" in str(table[first_data][index] or "").upper()
        )
        width = len(table[first_data]) - code_column
        header_parts = [""] * width
        for header_row in table[: first_data + 1]:
            for index in range(code_column, min(len(header_row), code_column + width)):
                cell = str(header_row[index] or "")
                if "-SK" not in cell.upper():
                    header_parts[index - code_column] += " " + cell
                else:
                    header_parts[index - code_column] += " " + cell.split("-SK", 1)[0]

        headers = [clean_header(value, index) for index, value in enumerate(header_parts)]
        modes = [unit_mode(value) for value in header_parts]
        parsed_rows: list[list[str]] = []
        metric_votes = 0

        for raw in table[first_data:]:
            if not raw or code_column >= len(raw):
                continue
            source_codes = [value for value in lines(raw[code_column]) if value.upper().startswith("-SK")]
            if not source_codes:
                continue
            metric_votes += sum("MM" in value.upper() for value in source_codes)
            columns = [distribute(raw[index] if index < len(raw) else "", len(source_codes)) for index in range(code_column, code_column + width)]
            for row_index, source_code in enumerate(source_codes):
                parsed_rows.append([
                    canonical_code(source_code, code) if column_index == 0 else columns[column_index][row_index]
                    for column_index in range(width)
                ])

        if not parsed_rows:
            continue
        system = "metric" if metric_votes >= len(parsed_rows) / 2 else "imperial"
        current = result.get(system)
        is_headerless_continuation = current and all(mode == "none" for mode in modes)
        if current and (
            len(current["columns"]) == len(headers)  # type: ignore[arg-type]
            or is_headerless_continuation
        ):
            # Some catalogs continue an imperial table on the next page without
            # repeating its header. Reuse the established schema so paired
            # in/mm cells keep following the active measurement system.
            headers = current["columns"]  # type: ignore[assignment]
            modes = system_modes[system]
            width = len(headers)
            parsed_rows = [(row + [""] * width)[:width] for row in parsed_rows]
        parsed_rows = [
            [
                cell if column_index == 0 else value_for_system(cell, modes[column_index], system)
                for column_index, cell in enumerate(row)
            ]
            for row in parsed_rows
        ]
        if current and current["columns"] == headers:
            current["rows"].extend(parsed_rows)  # type: ignore[union-attr]
        else:
            result[system] = {"columns": headers, "rows": parsed_rows}
            system_modes[system] = modes

    if code == "S68W":
        # This PDF visually contains a regular 5 x 2 imperial table, but its
        # first row is split across adjacent extraction cells. The text layer
        # preserves the rows correctly, so use it for this one table.
        imperial_rows: list[list[str]] = []
        for text_line in page_text.splitlines():
            match = re.search(r"(-SK1-CH-\S+)\s+(.+)$", text_line)
            if not match or "MM" in match.group(1).upper():
                continue
            values = match.group(2).split()
            if len(values) != 10:
                continue
            imperial_rows.append([
                canonical_code(match.group(1), code),
                *[normalize_imperial(values[index]) for index in (0, 2, 4, 6, 8)],
            ])
        if imperial_rows:
            result["imperial"] = {
                "columns": ["SKU", "A", "F", "D", "W", "L"],
                "rows": imperial_rows,
            }

    if code == "S74F" and "metric" not in result:
        # The individual SK-LOK sheet only includes the imperial table. The
        # current Skid Power double-ferrule catalog publishes these two metric
        # configurations on its S74F page, so preserve those documented values
        # directly instead of converting the imperial rows.
        result["metric"] = {
            "columns": [
                "SKU", "A", "P", "D", "E", "E1", "F", "F1", "L", "L1",
                "C", "Hole Size", "Max Panel Thickness",
            ],
            "rows": [
                ["S74F-6mm-4", "6", "1/4", "4.8", "19", "16", "44.4", "26.2", "51.8", "33.6", "15.3", "11.5", "10.2"],
                ["S74F-12mm-8", "12", "1/2", "9.5", "27", "24", "56.4", "31.8", "66.5", "41.9", "22.8", "19.5", "12.7"],
            ],
        }

    return result


def display(value: object) -> str:
    if value is None:
        return ""
    if isinstance(value, datetime):
        return f"{value.day}/{value.month}"
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip().replace('""', '"')


def rows_from_sheet(ws, start: int, end: int, columns: list[int], code: str) -> list[list[str]]:
    output: list[list[str]] = []
    for row_number in range(start, end + 1):
        values = [display(ws.cell(row_number, column).value) for column in columns]
        if not values[0]:
            continue
        if code == "S60":
            values[0] = values[0].split()[0]
        values[0] = values[0].replace("-SKTTF", code)
        values[0] = re.sub(r"^[Ss]\d+[A-Za-z]*", code, values[0]).replace(" - ", "-").replace(" ", "")
        output.append(values)
    return output


def parse_excel(code: str, path: Path) -> dict[str, dict[str, object]]:
    wb = load_workbook(path, data_only=True, read_only=False)
    ws = wb.active
    if code == "F300":
        rows = []
        for row_number in range(5, 16):
            tube_od = display(ws.cell(row_number, 1).value)
            flange_nps = display(ws.cell(row_number, 2).value)
            flange_class = display(ws.cell(row_number, 3).value)
            if not tube_od or not flange_nps or not flange_class:
                continue
            order_code = display(ws.cell(row_number, 4).value) or f"F {flange_class} {tube_od}"
            dimensions = [
                f"{float(ws.cell(row_number, column).value):.2f}"
                for column in range(5, 9)
            ]
            rows.append([
                order_code,
                normalize_imperial(tube_od),
                normalize_imperial(flange_nps),
                flange_class,
                *dimensions,
            ])
        return {
            "imperial": {
                "columns": ["SKU", "Tubo OD (in)", "Flange NPS", "Classe", "L (in)", "B (in)", "D/A (in)", "J (in)"],
                "rows": rows,
            },
        }
    if code == "S60":
        return {
            "metric": {"columns": ["SKU", "A"], "rows": rows_from_sheet(ws, 9, 17, [10, 11], code)},
            "imperial": {"columns": ["SKU", "A"], "rows": rows_from_sheet(ws, 9, 17, [7, 8], code)},
        }
    if code == "S61":
        return {
            "metric": {"columns": ["SKU", "A", "W", "L"], "rows": rows_from_sheet(ws, 35, 43, [1, 2, 3, 4], code)},
            "imperial": {"columns": ["SKU", "A", "W", "L"], "rows": rows_from_sheet(ws, 35, 43, [6, 7, 8, 9], code)},
        }
    if code == "S121":
        return {
            "metric": {"columns": ["SKU", "A", "W"], "rows": rows_from_sheet(ws, 14, 22, [4, 5, 6], code)},
            "imperial": {"columns": ["SKU", "A", "W"], "rows": rows_from_sheet(ws, 28, 37, [4, 5, 6], code)},
        }
    if code == "S64R":
        return {
            "metric": {"columns": ["SKU", "Tubo OD", "A", "B", "C", "D"], "rows": rows_from_sheet(ws, 33, 36, [1, 2, 3, 4, 5, 6], code)},
            "imperial": {"columns": ["SKU", "Tubo OD", "A", "B", "C", "D"], "rows": rows_from_sheet(ws, 33, 42, [9, 10, 11, 12, 13, 14], code)},
        }
    if code == "S71C":
        return {
            "imperial": {"columns": ["SKU", "A", "A mm", "P", "D", "W", "W mm", "E", "E1"], "rows": rows_from_sheet(ws, 4, 14, list(range(1, 10)), code)},
            "metric": {"columns": ["SKU", "A", "P", "D", "W", "W mm", "E", "E1"], "rows": rows_from_sheet(ws, 18, 24, list(range(1, 9)), code)},
        }
    if code == "S75":
        columns = ["SKU", "A", "A1", "D", "W", "N", "N1", "L", "L1", "I", "I1", "Furo painel", "Esp. painel máx."]
        return {
            "metric": {"columns": columns, "rows": rows_from_sheet(ws, 14, 16, list(range(1, 14)), code)},
            "imperial": {"columns": columns, "rows": rows_from_sheet(ws, 23, 28, list(range(1, 14)), code)},
        }
    raise ValueError(f"No spreadsheet parser for {code}")


def main() -> None:
    output: dict[str, dict[str, dict[str, object]]] = {}
    for folder in sorted(path for path in ASSETS.iterdir() if path.is_dir()):
        code = folder.name.upper()
        pdfs = list(folder.glob("*.pdf"))
        sheets = list(folder.glob("*.xlsx")) + list(folder.glob("*.xlsm"))
        if code in PDF_PREFIXES and pdfs:
            output[code] = parse_pdf(code, pdfs[0])
        elif sheets:
            output[code] = parse_excel(code, sheets[0])

    missing_systems = {
        code: sorted({"metric", "imperial"} - set(output.get(code, {})))
        for code in DUAL_SYSTEM_CODES
        if {"metric", "imperial"} - set(output.get(code, {}))
    }
    if missing_systems:
        raise ValueError(f"Missing measurement systems: {missing_systems}")

    OUTPUT.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {OUTPUT.relative_to(ROOT)} with {len(output)} products")


if __name__ == "__main__":
    main()
