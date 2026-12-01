FROM python:3.12-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# System packages reserved for PDF rendering, OCR fallback, and document inspection
RUN apt-get update && apt-get install -y --no-install-recommends \
    libmagic1 \
    tesseract-ocr \
    poppler-utils \
    && rm -rf /var/lib/apt/lists/*

RUN addgroup --system worker && adduser --system --ingroup worker worker

COPY backend/pyproject.toml ./
RUN pip install --no-cache-dir --upgrade pip

COPY backend/app ./app
COPY backend/workers ./workers

USER worker

CMD ["python", "-m", "workers.app"]
