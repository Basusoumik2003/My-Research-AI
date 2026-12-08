FROM python:3.12-slim
WORKDIR /app
COPY backend/services/document-processing/pyproject.toml .
RUN pip install --no-cache-dir .
COPY backend/services/document-processing/app ./app
ENV PYTHONUNBUFFERED=1 PORT=8090
EXPOSE 8090
CMD ["uvicorn","app.main:app","--host","0.0.0.0","--port","8090"]
