# Backend

LuisBank's FastAPI service. The application code is in `src/`, tests are in `tests/`, and operational utilities are in `scripts/`.

## Development

Run these commands from this directory:

```bash
python -m pip install -r requirements.txt
uvicorn src.main:app --reload
```

Run the test suite with `pytest`. Python scripts can be invoked as modules, for example: `python -m scripts.db_migrate`.
