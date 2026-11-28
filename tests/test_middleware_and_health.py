"""Tests for HTTP observability middleware, security headers, and health/readiness probes."""
from __future__ import annotations

from fastapi.testclient import TestClient

from backend.main import app


client = TestClient(app)


def test_observability_and_security_headers_attached():
    res = client.get("/api/v1/health", headers={"X-Request-ID": "trace-spadescope-001"})
    assert res.status_code == 200
    assert res.headers.get("X-Request-ID") == "trace-spadescope-001"
    assert float(res.headers.get("X-Process-Time-Ms", "-1")) >= 0.0
    assert res.headers.get("X-Content-Type-Options") == "nosniff"
    assert res.headers.get("X-Frame-Options") == "SAMEORIGIN"
    assert res.headers.get("Referrer-Policy") == "strict-origin-when-cross-origin"


def test_health_and_readiness_payloads():
    health = client.get("/api/v1/health")
    assert health.status_code == 200
    h_data = health.json()
    assert h_data["status"] == "healthy"
    assert h_data["version"] == app.version
    assert h_data["uptime_seconds"] >= 0.0

    ready = client.get("/api/v1/health/ready")
    assert ready.status_code == 200
    r_data = ready.json()
    assert r_data["ready"] is True
    assert r_data["version"] == app.version
    assert isinstance(r_data["cached_policies"], int)
