from datetime import datetime
from uuid import UUID, uuid4
from sqlalchemy import DateTime, Integer, String, Text, UniqueConstraint, JSON, UUID as SAUUID, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
class Base(DeclarativeBase): pass
class DocumentProcessingJob(Base):
    __tablename__ = "document_processing_jobs"
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4)
    event_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), unique=True, index=True)
    document_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    document_version_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    user_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    project_id: Mapped[UUID | None] = mapped_column(SAUUID(as_uuid=True), nullable=True, index=True)
    status: Mapped[str] = mapped_column(String(32), default="PENDING", index=True)
    stage: Mapped[str] = mapped_column(String(32), default="DOWNLOAD")
    retry_count: Mapped[int] = mapped_column(Integer, default=0)
    error_code: Mapped[str | None] = mapped_column(String(64), nullable=True)
    error_message: Mapped[str | None] = mapped_column(Text, nullable=True)
    started_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
class ExtractedDocument(Base):
    __tablename__ = "extracted_documents"
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4)
    document_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    document_version_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), unique=True, index=True)
    user_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    extraction_status: Mapped[str] = mapped_column(String(32))
    extracted_text_storage_key: Mapped[str | None] = mapped_column(String(500), nullable=True)
    page_count: Mapped[int | None] = mapped_column(Integer, nullable=True)
    word_count: Mapped[int] = mapped_column(Integer, default=0)
    character_count: Mapped[int] = mapped_column(Integer, default=0)
    language: Mapped[str | None] = mapped_column(String(16), nullable=True)
    parser_name: Mapped[str] = mapped_column(String(64))
    parser_version: Mapped[str | None] = mapped_column(String(64), nullable=True)
    metadata_json: Mapped[dict] = mapped_column("metadata", JSON, default=dict)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
class DocumentChunk(Base):
    __tablename__ = "document_chunks"
    __table_args__ = (UniqueConstraint("document_version_id", "chunk_index", name="uq_chunk_version_index"),)
    id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), primary_key=True, default=uuid4)
    document_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    document_version_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    user_id: Mapped[UUID] = mapped_column(SAUUID(as_uuid=True), index=True)
    project_id: Mapped[UUID | None] = mapped_column(SAUUID(as_uuid=True), nullable=True, index=True)
    chunk_index: Mapped[int] = mapped_column(Integer)
    content: Mapped[str] = mapped_column(Text)
    token_count: Mapped[int | None] = mapped_column(Integer, nullable=True)
    page_start: Mapped[int | None] = mapped_column(Integer, nullable=True)
    page_end: Mapped[int | None] = mapped_column(Integer, nullable=True)
    section_title: Mapped[str | None] = mapped_column(String(500), nullable=True)
    metadata_json: Mapped[dict] = mapped_column("metadata", JSON, default=dict)
    content_hash: Mapped[str] = mapped_column(String(64), index=True)
