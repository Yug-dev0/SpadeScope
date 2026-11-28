"""Unit tests for the non-secret environment diagnostic script."""
from __future__ import annotations

import json

from scripts.check_env import collect_diagnostics


def test_collect_diagnostics_never_exposes_secrets(monkeypatch):
    monkeypatch.setenv("GROQ_API_KEY", "gsk_super_secret_do_not_leak")
    monkeypatch.setenv("MONGODB_URI", "mongodb+srv://secretuser:secretpass@cluster.example.net/")
    diag = collect_diagnostics()
    serialized = json.dumps(diag)

    assert "gsk_super_secret_do_not_leak" not in serialized
    assert "secretpass" not in serialized
    assert diag["groq_api_key_configured"] is True
    assert diag["mongodb_uri_configured"] is True
    assert isinstance(diag["bundled_pdf_count"], int)
