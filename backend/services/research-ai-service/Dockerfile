FROM python:3.12-slim
WORKDIR /app
COPY backend/services/research-ai-service/pyproject.toml .
RUN pip install --no-cache-dir .
COPY backend/services/research-ai-service/app ./app
COPY backend/services/research-ai-service/alembic.ini ./alembic.ini
ENV PYTHONUNBUFFERED=1 PORT=8092
EXPOSE 8092
CMD ["uvicorn","app.main:app","--host","0.0.0.0","--port","8092"]
