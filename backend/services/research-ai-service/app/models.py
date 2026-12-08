from datetime import datetime
from uuid import UUID, uuid4
from sqlalchemy import DateTime, Integer, String, Text, JSON, UUID as SAUUID, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
class Base(DeclarativeBase): pass
class ResearchConversation(Base):
    __tablename__ = "research_conversations"
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); project_id: Mapped[UUID | None] = mapped_column(SAUUID(as_uuid=True), nullable=True, index=True)
    title: Mapped[str] = mapped_column(String(255), default="New research conversation"); conversation_type: Mapped[str] = mapped_column(String(24), default="GENERAL"); status: Mapped[str] = mapped_column(String(24), default="ACTIVE", index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now()); updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now()); last_message_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
class ResearchMessage(Base):
    __tablename__ = "research_messages"
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4); conversation_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); user_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); role: Mapped[str] = mapped_column(String(16)); content: Mapped[str] = mapped_column(Text); status: Mapped[str] = mapped_column(String(16), default="PENDING"); model_provider: Mapped[str | None] = mapped_column(String(32), nullable=True); model_name: Mapped[str | None] = mapped_column(String(128), nullable=True); input_tokens: Mapped[int | None] = mapped_column(Integer, nullable=True); output_tokens: Mapped[int | None] = mapped_column(Integer, nullable=True); latency_ms: Mapped[int | None] = mapped_column(Integer, nullable=True); created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), index=True)
class ResearchCitation(Base):
    __tablename__ = "research_citations"
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4); message_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); document_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); document_version_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); chunk_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); citation_index: Mapped[int] = mapped_column(Integer); page_start: Mapped[int | None] = mapped_column(Integer, nullable=True); page_end: Mapped[int | None] = mapped_column(Integer, nullable=True); section_title: Mapped[str | None] = mapped_column(String(500), nullable=True); quoted_text: Mapped[str | None] = mapped_column(Text, nullable=True); relevance_score: Mapped[float | None] = mapped_column(nullable=True); created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
class ResearchQueryLog(Base):
    __tablename__ = "research_query_logs"
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4); user_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); conversation_id: Mapped[UUID | None] = mapped_column(SAUUID(as_uuid=True), nullable=True); project_id: Mapped[UUID | None] = mapped_column(SAUUID(as_uuid=True), nullable=True); query_type: Mapped[str] = mapped_column(String(32)); retrieval_count: Mapped[int] = mapped_column(Integer, default=0); model_provider: Mapped[str | None] = mapped_column(String(32), nullable=True); model_name: Mapped[str | None] = mapped_column(String(128), nullable=True); latency_ms: Mapped[int | None] = mapped_column(Integer, nullable=True); status: Mapped[str] = mapped_column(String(16), default="COMPLETED"); created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), index=True)
class ResearchFeedback(Base):
    __tablename__ = "research_feedback"
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4); user_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); message_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True); rating: Mapped[str] = mapped_column(String(16)); feedback_text: Mapped[str | None] = mapped_column(Text, nullable=True); created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
