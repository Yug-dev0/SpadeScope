"""Unit tests for shared policy summary serializer helpers."""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timezone

from backend.api.helpers import cached_policy_to_summary, db_policy_to_summary


@dataclass
class _StubPolicy:
    fingerprint: str
    filename: str
    page_count: int
    extracted_characters: int
    chunks: tuple[str, ...]


def test_db_policy_to_summary_formats_timestamps():
    now = datetime(2026, 1, 15, 10, 30, tzinfo=timezone.utc)
    summary = db_policy_to_summary(
        {
            "id": "pol_1",
            "document_name": "Care_Plan.pdf",
            "document_hash": "abc123",
            "page_count": 12,
            "created_at": now,
            "metadata": {"char_count": 4200, "chunk_count": 4},
        }
    )
    assert summary.id == "pol_1"
    assert summary.policy_id == "pol_1"
    assert summary.filename == "Care_Plan.pdf"
    assert summary.created_at == now.isoformat()
    assert summary.total_characters == 4200
    assert summary.total_chunks == 4


def test_cached_policy_to_summary_populates_counts():
    stub = _StubPolicy(
        fingerprint="fp_999",
        filename="ReAssure.pdf",
        page_count=24,
        extracted_characters=98000,
        chunks=("c1", "c2", "c3"),
    )
    summary = cached_policy_to_summary(stub, status_label="offline")
    assert summary.id == "fp_999"
    assert summary.status == "offline"
    assert summary.total_chunks == 3
    assert summary.total_characters == 98000
