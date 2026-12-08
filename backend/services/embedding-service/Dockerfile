FROM python:3.12-slim
WORKDIR /app
COPY backend/services/embedding-service/pyproject.toml .
RUN pip install --no-cache-dir .
COPY backend/services/embedding-service/app ./app
ENV PYTHONUNBUFFERED=1 PORT=8091
EXPOSE 8091
CMD ["uvicorn","app.main:app","--host","0.0.0.0","--port","8091"]
