from __future__ import annotations

import json
import re
import shutil
from pathlib import Path

import pdfplumber
from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets" / "PIPE_FITTINGS"
PUBLIC_ROOT = ROOT / "public" / "assets" / "pipe-fittings"
OUTPUT = ROOT / "lib" / "generated-pipe-fitting-dimensions.json"


PDF_SCHEMAS = {
    "K100": ("LW8", 1, ("N", "D", "W")),
    "K100M": ("LW2", 1, ("N", "D", "W")),
    "K101": ("LW3F", 1, ("N", "D", "W")),
    "K101L": ("LWTMT", 1, ("N", "N1", "D", "W")),
    "K102": ("LW4", 1, ("N", "D", "W")),
    "K110": ("LWAR", 2, ("L", "D", "W")),
    "K113": ("LW1L", 1, ("L", "D", "W")),
    "K116": ("LW82", 2, ("N", "N1", "D", "W")),
    "K120": ("LWAA", 2, ("L", "D", "W")),
    "K121": ("LWP", 1, ("L", "W")),
    "K122": ("LW1N", 1, ("L", "D", "W")),
}

CONNECTION_LABELS = {
    "K100": ("T - rosca fêmea",),
    "K100M": ("T - rosca macho",),
    "K101": ("T - rosca fêmea",),
    "K101C": ("T - rosca macho/fêmea",),
    "K101L": ("T - rosca macho/fêmea",),
    "K102": ("T - rosca fêmea",),
    "K103": ("T - rosca fêmea",),
    "K108": ("T - rosca fêmea",),
    "K110": ("T - rosca macho", "T1 - rosca fêmea"),
    "K113": ("T - rosca macho",),
    "K116": ("T - rosca fêmea", "T1 - rosca macho"),
    "K119": ("T - rosca fêmea", "T1 - rosca fêmea"),
    "K120": ("T - rosca fêmea", "T1 - rosca macho"),
    "K121": ("T - rosca macho",),
    "K122": ("T - rosca macho",),
    "K123": ("T - rosca macho", "T1 - rosca macho"),
    "K130F": ("Hose ID", "T - rosca fêmea"),
    "K130LT": ("Hose ID", "Tubo OD"),
    "K130M": ("Hose ID", "T - rosca macho"),
}


def display(value: object) -> str:
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip()


def normalize_size(value: str) -> str:
    value = " ".join(value.replace('"', "").split())
    return re.sub(r"^(\d+)-(\d+/\d+)$", r"\1 \2", value)


def configured_sku(code: str, primary: str, secondary: str | None = None) -> str:
    return f"{code}-{primary}{f' X {secondary}' if secondary else ''}"


def build_product(
    code: str,
    records: list[dict[str, object]],
) -> dict[str, object]:
    labels = CONNECTION_LABELS[code]
    systems: dict[str, dict[str, object]] = {}

    for system in ("imperial", "metric"):
        columns = ["SKU", *labels]
        dimension_names: list[str] = []
        for record in records:
            for name in record["dimensions"]:  # type: ignore[index]
                if name not in dimension_names:
                    dimension_names.append(name)

        for name in dimension_names:
            has_metric = any(
                (record["dimensions"].get(name) or {}).get("metric")  # type: ignore[index,union-attr]
                for record in records
            )
            unit = "mm" if system == "metric" and has_metric else "in"
            suffix = "HEX " if name == "W" else ""
            columns.append(f"{name} ({suffix}{unit})")

        rows: list[list[str]] = []
        configurations: list[dict[str, str]] = []
        for record in records:
            primary = str(record["primary"])
            secondary = str(record.get("secondary") or "")
            sku = configured_sku(code, primary, secondary or None)
            values = [sku, primary]
            if len(labels) > 1:
                values.append(secondary)
            for name in dimension_names:
                dimension = record["dimensions"].get(name, {})  # type: ignore[index,union-attr]
                values.append(
                    str(
                        dimension.get(system)
                        or dimension.get("imperial")
                        or ""
                    )
                )
            rows.append(values)
            configurations.append({
                "sku": sku,
                "primarySize": primary,
                "secondarySize": secondary,
                "sourceCode": str(record.get("sourceCode") or ""),
            })

        systems[system] = {
            "columns": columns,
            "rows": rows,
            "configurations": configurations,
        }

    return {"systems": systems}


def parse_pdf(code: str, path: Path) -> list[dict[str, object]]:
    prefix, size_count, dimensions = PDF_SCHEMAS[code]
    with pdfplumber.open(path) as document:
        text = "\n".join(page.extract_text() or "" for page in document.pages)

    records: list[dict[str, object]] = []
    expected_values = size_count + len(dimensions) * 2
    pattern = re.compile(rf"(-{re.escape(prefix)}-\S+)\s+(.+)", re.I)

    for line in text.splitlines():
        match = pattern.search(line)
        if not match:
            continue
        values = match.group(2).split()
        if len(values) < expected_values:
            continue
        primary = normalize_size(values[0])
        secondary = normalize_size(values[1]) if size_count == 2 else None
        offset = size_count
        dimension_values: dict[str, dict[str, str]] = {}
        for index, name in enumerate(dimensions):
            dimension_values[name] = {
                "imperial": normalize_size(values[offset + index * 2]),
                "metric": values[offset + index * 2 + 1],
            }
        records.append({
            "sourceCode": match.group(1).lstrip("-"),
            "primary": primary,
            "secondary": secondary,
            "dimensions": dimension_values,
        })

    if not records:
        raise ValueError(f"No dimensional rows extracted for {code}")
    return records


def row_record(
    source: object,
    primary: object,
    secondary: object | None,
    dimensions: dict[str, tuple[object, object | None]],
) -> dict[str, object]:
    return {
        "sourceCode": display(source),
        "primary": normalize_size(display(primary)),
        "secondary": normalize_size(display(secondary)) if secondary is not None else None,
        "dimensions": {
            name: {
                "imperial": normalize_size(display(values[0])),
                "metric": display(values[1]) if values[1] is not None else "",
            }
            for name, values in dimensions.items()
        },
    }


def parse_excel(code: str, path: Path) -> list[dict[str, object]]:
    workbook = load_workbook(path, data_only=True, read_only=True)
    sheet = workbook.active
    records: list[dict[str, object]] = []

    for row in sheet.iter_rows(min_row=3, values_only=True):
        if not row or not row[0] or str(row[0]).lower().startswith("dimensions"):
            continue
        if code == "K101C":
            records.append(row_record(row[0], row[1], None, {
                "M": (row[2], row[3]), "N": (row[4], row[5]),
                "N1": (row[6], row[7]), "D": (row[8], row[9]),
                "W": (row[10], None),
            }))
        elif code == "K103":
            records.append(row_record(row[0], row[1], None, {
                "L": (row[2], row[3]), "D": (row[4], row[5]), "W": (row[6], None),
            }))
        elif code == "K108":
            records.append(row_record(row[0], row[1], None, {
                "L": (row[2], row[3]), "W": (row[4], None),
            }))
        elif code == "K130F":
            records.append(row_record(row[0], row[1], row[2], {
                "C": (row[3], row[4]), "D": (row[5], row[6]),
                "F": (row[7], row[8]), "L": (row[9], row[10]),
                "W": (row[11], None),
            }))
        elif code == "K130LT":
            records.append(row_record(row[0], row[1], row[2], {
                "C": (row[3], row[4]), "D": (row[5], row[6]),
                "D1": (row[7], row[8]), "F": (row[9], row[10]),
                "I": (row[11], row[12]), "L": (row[13], row[14]),
                "W": (row[15], None),
            }))
        elif code == "K130M":
            records.append(row_record(row[0], row[1], row[2], {
                "C": (row[3], row[4]), "D": (row[5], row[6]),
                "D1": (row[7], row[8]), "F": (row[9], row[10]),
                "H": (row[11], row[12]), "L": (row[13], row[14]),
                "W": (row[15], None),
            }))
        else:
            raise ValueError(f"No spreadsheet parser for {code}")

    if not records:
        raise ValueError(f"No spreadsheet rows extracted for {code}")
    return records


def manual_records() -> dict[str, list[dict[str, object]]]:
    k119 = [
        ("1/4", "1/8", "1.22", "31.0", "0.34", "8.6", "3/4"),
        ("3/8", "1/4", "1.38", "35.1", "0.45", "11.4", "7/8"),
        ("1/2", "1/8", "1.56", "39.6", "0.34", "8.6", "1 1/16"),
        ("1/2", "1/4", "1.75", "44.5", "0.45", "11.4", "1 1/16"),
        ("1/2", "3/8", "1.78", "45.2", "0.59", "15.0", "1 1/16"),
        ("3/4", "1/4", "1.81", "46.0", "0.45", "11.4", "1 5/16"),
        ("3/4", "1/2", "2.06", "52.3", "0.73", "18.5", "1 5/16"),
        ("1", "1/2", "2.19", "55.6", "0.73", "18.5", "1 5/8"),
        ("1", "3/4", "2.25", "57.2", "0.94", "23.9", "1 5/8"),
    ]
    k123 = [
        ("1/8", "1/16", "1.01", "25.7", "0.12", "3.0", "7/16"),
        ("1/4", "1/8", "1.22", "31.0", "0.19", "4.8", "9/16"),
        ("3/8", "1/8", "1.25", "31.8", "0.19", "4.8", "11/16"),
        ("3/8", "1/4", "1.43", "36.3", "0.28", "7.1", "11/16"),
        ("1/2", "1/8", "1.47", "37.3", "0.19", "4.8", "7/8"),
        ("1/2", "1/4", "1.65", "41.9", "0.28", "7.1", "7/8"),
        ("1/2", "3/8", "1.65", "41.9", "0.38", "9.6", "7/8"),
        ("3/4", "1/4", "1.65", "41.9", "0.28", "7.1", "1 1/16"),
        ("3/4", "1/2", "1.84", "46.7", "0.47", "11.9", "1 1/16"),
        ("1", "1/2", "2.13", "54.1", "0.47", "11.9", "1 3/8"),
        ("1", "3/4", "2.13", "54.1", "0.62", "15.8", "1 3/8"),
    ]

    return {
        "K119": [
            row_record(f"K119_{primary} X {secondary}", primary, secondary, {
                "L": (length_in, length_mm), "D": (diameter_in, diameter_mm),
                "W": (width, None),
            })
            for primary, secondary, length_in, length_mm, diameter_in, diameter_mm, width in k119
        ],
        "K123": [
            row_record(f"K123_{primary} X {secondary}", primary, secondary, {
                "L": (length_in, length_mm), "D": (diameter_in, diameter_mm),
                "W": (width, None),
            })
            for primary, secondary, length_in, length_mm, diameter_in, diameter_mm, width in k123
        ],
    }


def copy_media() -> None:
    products_root = PUBLIC_ROOT / "products"
    products_root.mkdir(parents=True, exist_ok=True)

    for folder in sorted(path for path in ASSETS.iterdir() if path.is_dir()):
        code = folder.name.upper()
        destination = products_root / code.lower()
        destination.mkdir(parents=True, exist_ok=True)

        product_image = next(iter(folder.glob(f"{code}.png")), None)
        black_image = next(iter(folder.glob("*_BLACK.*")), None)
        drawing_image = next(iter(folder.glob("*_DRAW.*")), None)
        if drawing_image is None:
            drawing_image = next(iter(folder.glob("*.jpg")), None)

        if not product_image or not black_image or not drawing_image:
            raise FileNotFoundError(f"Missing normalized media for {code}")

        shutil.copy2(product_image, destination / f"product{product_image.suffix.lower()}")
        shutil.copy2(black_image, destination / f"black{black_image.suffix.lower()}")
        shutil.copy2(drawing_image, destination / f"drawing{drawing_image.suffix.lower()}")

        datasheet = next(iter(folder.glob("*.xlsx")), None) or next(iter(folder.glob("*.pdf")), None)
        if datasheet:
            shutil.copy2(datasheet, destination / f"datasheet{datasheet.suffix.lower()}")

    catalog = next(ASSETS.glob("*.pdf"))
    shutil.copy2(catalog, PUBLIC_ROOT / "catalogo-conexoes-roscadas.pdf")


def main() -> None:
    manual = manual_records()
    output: dict[str, dict[str, object]] = {}

    for folder in sorted(path for path in ASSETS.iterdir() if path.is_dir()):
        code = folder.name.upper()
        if code in manual:
            records = manual[code]
        elif code in PDF_SCHEMAS:
            records = parse_pdf(code, next(folder.glob("*.pdf")))
        else:
            sheet = next(folder.glob("*.xlsx"), None)
            if not sheet:
                raise FileNotFoundError(f"Missing dimensional source for {code}")
            records = parse_excel(code, sheet)
        output[code] = build_product(code, records)

    expected = {path.name.upper() for path in ASSETS.iterdir() if path.is_dir()}
    if set(output) != expected:
        raise ValueError(f"Product mismatch: expected {sorted(expected)}, received {sorted(output)}")

    OUTPUT.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    copy_media()
    print(f"Generated {OUTPUT.relative_to(ROOT)} with {len(output)} products")
    print(f"Synchronized media under {PUBLIC_ROOT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
