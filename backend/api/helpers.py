"""Shared serialization helpers for FastAPI policy endpoints."""
from __future__ import annotations

from typing import Any

from backend.api.schemas import PolicySummary


def _format_timestamp(value: Any) -> str | None:
    if value is None:
        return None
    if hasattr(value, "isoformat"):
        return value.isoformat()
    text = str(value).strip()
    return text or None


def db_policy_to_summary(doc: dict[str, Any]) -> PolicySummary:
    """Convert a MongoDB policy metadata document into a PolicySummary response."""
    return PolicySummary(
        id=doc.get("id", ""),
        document_name=doc.get("document_name", "Untitled Policy"),
        document_hash=doc.get("document_hash", ""),
        page_count=doc.get("page_count", 1),
        processing_status=doc.get("processing_status", "processed"),
        created_at=_format_timestamp(doc.get("created_at")),
        updated_at=_format_timestamp(doc.get("updated_at")),
        metadata=doc.get("metadata", {}),
    )


def cached_policy_to_summary(policy: Any, *, status_label: str = "bundled") -> PolicySummary:
    """Convert an in-memory PreparedPolicy into a PolicySummary response."""
    chunk_count = len(getattr(policy, "chunks", ()) or ())
    char_count = getattr(policy, "extracted_characters", 0)
    return PolicySummary(
        id=policy.fingerprint,
        policy_id=policy.fingerprint,
        document_name=policy.filename,
        filename=policy.filename,
        document_hash=policy.fingerprint,
        page_count=policy.page_count,
        total_characters=char_count,
        total_chunks=chunk_count,
        processing_status="processed",
        status=status_label,
        metadata={
            "char_count": char_count,
            "chunk_count": chunk_count,
        },
    )
