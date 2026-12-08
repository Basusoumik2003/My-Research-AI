import os
from dotenv import load_dotenv
load_dotenv()
class Settings:
    database_url = os.getenv("DATABASE_URL", "postgresql+asyncpg://postgres:database2003@localhost:5432/research_ai_db")
    jwt_access_secret = os.getenv("JWT_ACCESS_SECRET", "")
    embedding_service_url = os.getenv("EMBEDDING_SERVICE_URL", "http://localhost:8091")
    llm_provider = os.getenv("LLM_PROVIDER", "openai")
    openai_key = os.getenv("OPENAI_API_KEY", ""); openai_model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
    gemini_key = os.getenv("GEMINI_API_KEY", ""); gemini_model = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
    temperature = float(os.getenv("LLM_TEMPERATURE", "0.2")); max_output_tokens = int(os.getenv("LLM_MAX_OUTPUT_TOKENS", "3000")); timeout = float(os.getenv("LLM_TIMEOUT_SECONDS", "60"))
    top_k = int(os.getenv("RAG_TOP_K", "10")); min_score = float(os.getenv("RAG_MIN_SCORE", "0.35")); max_chunks = int(os.getenv("RAG_MAX_CONTEXT_CHUNKS", "8")); history_window = int(os.getenv("CONVERSATION_HISTORY_WINDOW", "10"))
settings = Settings()
