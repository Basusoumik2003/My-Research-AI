from dataclasses import dataclass
import hashlib, re
from .parser import PageText
@dataclass
class Chunk:
    index: int; content: str; page_start: int | None; page_end: int | None; section_title: str | None; token_count: int; content_hash: str
def normalize(text: str) -> str:
    return re.sub(r"[ \t]+", " ", text.replace("\r\n", "\n")).strip()
def chunk_pages(pages: list[PageText], target: int = 800, maximum: int = 1000, overlap: int = 120, minimum: int = 100) -> list[Chunk]:
    words: list[tuple[str, int, str | None]] = []
    for page in pages:
        words.extend((w, page.page_number, page.section_title) for w in normalize(page.text).split())
    if not words: return []
    chunks: list[Chunk] = []; start = 0; index = 0
    while start < len(words):
        end = min(len(words), start + maximum)
        if end < len(words): end = min(len(words), start + target)
        if end - start < minimum and start > 0: end = min(len(words), start + minimum)
        text = " ".join(x[0] for x in words[start:end]); digest = hashlib.sha256(text.encode()).hexdigest()
        chunks.append(Chunk(index, text, words[start][1], words[end - 1][1], words[start][2], len(text.split()), digest)); index += 1
        if end == len(words): break
        start = max(start + 1, end - overlap)
    return chunks
