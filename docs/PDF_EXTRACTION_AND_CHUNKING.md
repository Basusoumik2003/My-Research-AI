# PDF extraction and chunking

PyMuPDF extracts page-by-page text. Whitespace is normalized without removing
academic punctuation. Chunks preserve page start/end and section metadata and
use deterministic content hashes. Image-only PDFs fail explicitly until an OCR
adapter is added.
