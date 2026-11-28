# Contributing to SpadeScope

Thank you for helping improve **SpadeScope**!

## Development Setup
1. Create a Python virtual environment and install backend requirements:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```
2. Install frontend dependencies:
   ```bash
   npm install --prefix frontend
   ```
3. Copy `.env.example` to `.env` and add `GROQ_API_KEY` (plus `MONGODB_URI` if using MongoDB Atlas).

## Verification Before Opening a PR
- Run the backend test suite:
  ```bash
  pytest -q
  ```
- Type-check and build the frontend:
  ```bash
  npm run build --prefix frontend
  ```
- Run environment diagnostics (safe, never prints secrets):
  ```bash
  python scripts/check_env.py
  ```

## Engineering Guidelines
- **Zero-Trust Citation Integrity**: Never relax verbatim substring checks or categorical verdict boundaries in `backend/qa/`.
- **Tenant Isolation**: All user-owned policies, conversations, and analysis records must remain strictly scoped by `user_id`.
- **Accessibility & Motion**: Respect `prefers-reduced-motion` for all UI animations and preserve keyboard navigation and ARIA attributes.
