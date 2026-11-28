"""Non-secret environment and dependency diagnostic script for SpadeScope."""
from __future__ import annotations

import importlib
import json
import os
from pathlib import Path
import sys

from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


def collect_diagnostics() -> dict[str, object]:
    """Collect safe runtime diagnostics without exposing secret values."""
    load_dotenv(ROOT / ".env")
    required_modules = ["fastapi", "uvicorn", "pydantic", "pymongo", "fitz", "groq", "jwt"]
    modules = {}
    for mod in required_modules:
        try:
            importlib.import_module(mod)
            modules[mod] = "installed"
        except Exception:
            modules[mod] = "missing"

    pdfs_dir = ROOT / "pdfs"
    bundled_pdfs = sorted(p.name for p in pdfs_dir.glob("*.pdf")) if pdfs_dir.exists() else []

    groq_key = os.getenv("GROQ_API_KEY", "").strip()
    mongo_uri = os.getenv("MONGODB_URI", "").strip()
    jwt_secret = os.getenv("SPADESCOPE_JWT_SECRET", "").strip()

    return {
        "python_version": sys.version.split()[0],
        "env_file_present": (ROOT / ".env").is_file(),
        "groq_api_key_configured": bool(groq_key),
        "mongodb_uri_configured": bool(mongo_uri),
        "jwt_secret_configured": bool(jwt_secret),
        "bundled_pdf_count": len(bundled_pdfs),
        "modules": modules,
    }


def main() -> int:
    diag = collect_diagnostics()
    print(json.dumps(diag, indent=2))
    missing = [k for k, v in diag["modules"].items() if v != "installed"]  # type: ignore[union-attr]
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
