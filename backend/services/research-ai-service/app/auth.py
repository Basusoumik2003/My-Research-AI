from uuid import UUID
import jwt
from fastapi import Header, HTTPException
from .config import settings
def user_id(authorization: str | None = Header(default=None)) -> UUID:
    if not authorization or not authorization.startswith("Bearer "): raise HTTPException(401, "Authentication required")
    try: return UUID(str(jwt.decode(authorization[7:], settings.jwt_access_secret, algorithms=["HS256"], issuer="my-research-auth", audience="my-research-api")["sub"]))
    except Exception: raise HTTPException(401, "Invalid or expired access token")
