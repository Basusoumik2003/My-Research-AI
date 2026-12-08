from dataclasses import dataclass
@dataclass
class PageText:
    page_number: int
    text: str
    section_title: str | None = None
class DocumentParser:
    name = "base"
    def parse(self, data: bytes) -> list[PageText]: raise NotImplementedError
class PyMuPDFParser(DocumentParser):
    name = "pymupdf"
    def parse(self, data: bytes) -> list[PageText]:
        try:
            import fitz
        except ImportError as exc:
            raise RuntimeError("PyMuPDF is not installed") from exc
        try: document = fitz.open(stream=data, filetype="pdf")
        except Exception as exc: raise ValueError("CORRUPTED_OR_UNREADABLE_PDF") from exc
        if document.needs_pass: raise ValueError("PASSWORD_PROTECTED_PDF")
        pages = [PageText(i + 1, page.get_text("text").strip()) for i, page in enumerate(document)]
        if not any(p.text for p in pages): raise ValueError("NO_EXTRACTABLE_TEXT")
        return pages
