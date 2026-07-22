from hashlib import sha256
from pathlib import Path

import pypdfium2 as pdfium
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
PDF_DIR = ROOT / "output" / "pdf"
RENDER_DIR = ROOT / "tmp" / "pdfs" / "fittings-catalog"
EXPECTED_TEXT = {
    "pt": ("CONEXÕES DUPLA ANILHA", "EXCELÊNCIA BRASILEIRA"),
    "en": ("DOUBLE FERRULE FITTINGS", "BRAZILIAN EXCELLENCE"),
    "es": ("CONEXIONES DE DOBLE FÉRULA", "EXCELENCIA BRASILEÑA"),
}
SELECTED_PT_PAGES = (1, 2, 3, 6, 8, 25, 32, 33)


def digest(path: Path) -> str:
    return sha256(path.read_bytes()).hexdigest()


RENDER_DIR.mkdir(parents=True, exist_ok=True)

for locale, phrases in EXPECTED_TEXT.items():
    path = PDF_DIR / f"skid-power-dupla-anilha-{locale}.pdf"
    reader = PdfReader(path)
    if len(reader.pages) != 33:
        raise RuntimeError(f"{path.name}: expected 33 pages, received {len(reader.pages)}")

    width = float(reader.pages[0].mediabox.width)
    height = float(reader.pages[0].mediabox.height)
    if abs(width - 595.28) > 0.5 or abs(height - 841.89) > 0.5:
        raise RuntimeError(f"{path.name}: unexpected page size {width:.2f} x {height:.2f} pt")

    text = "\n".join(page.extract_text() or "" for page in reader.pages)
    for phrase in (*phrases, "S68", "F300"):
        if phrase not in text:
            raise RuntimeError(f"{path.name}: missing expected text {phrase!r}")

    document = pdfium.PdfDocument(path)
    page_numbers = SELECTED_PT_PAGES if locale == "pt" else (1, 8, 33)
    for page_number in page_numbers:
        image = document[page_number - 1].render(scale=1.35).to_pil()
        image.save(RENDER_DIR / f"{locale}-{page_number:02d}.png")
    document.close()
    print(f"Verified {path.name}: 33 A4 pages")

legacy = ROOT / "public" / "assets" / "catalogo_dupla_anilha.pdf"
portuguese = PDF_DIR / "skid-power-dupla-anilha-pt.pdf"
if digest(legacy) != digest(portuguese):
    raise RuntimeError("Legacy Portuguese catalog copy is not synchronized")

print("Verified localized text, selected renders and legacy Portuguese copy")
