from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine
from .config import settings
engine = None
sessions = None
def get_sessions():
    global engine, sessions
    if sessions is None:
        engine = create_async_engine(settings.database_url, pool_pre_ping=True)
        sessions = async_sessionmaker(engine, expire_on_commit=False)
    return sessions
