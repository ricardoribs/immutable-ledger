# Backend

API FastAPI do LuisBank. A aplicação fica em `src/`, os testes em `tests/` e os utilitários operacionais em `scripts/`.

## Desenvolvimento

Execute a partir desta pasta:

```bash
python -m pip install -r requirements.txt
uvicorn src.main:app --reload
```

Rode a suíte com `pytest`. Scripts Python podem ser chamados como módulos, por exemplo `python -m scripts.db_migrate`.
