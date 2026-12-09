from uuid import uuid4

import pytest
from httpx import AsyncClient


def _account_payload():
    suffix = uuid4().hex
    return {
        "name": f"Tester {suffix[:8]}",
        "cpf": (
            f"{int(suffix[:8], 16) % 100_000_000:08d}"
            f"{int(suffix[8:11], 16) % 1000:03d}"
        ),
        "email": f"tester-{suffix}@example.com",
        "password": "secret_password",
    }


async def _create_account(client: AsyncClient):
    payload = _account_payload()
    response = await client.post("/ledger/accounts", json=payload)
    assert response.status_code == 201, response.text

    login = await client.post(
        "/ledger/auth/login",
        data={"username": payload["email"], "password": payload["password"]},
    )
    assert login.status_code == 200, login.text

    return response.json()["id"], {
        "Authorization": f"Bearer {login.json()['access_token']}"
    }


@pytest.mark.asyncio
async def test_health_check(client: AsyncClient):
    response = await client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


@pytest.mark.asyncio
async def test_create_account_and_login(client: AsyncClient):
    payload = _account_payload()
    response = await client.post("/ledger/accounts", json=payload)

    assert response.status_code == 201, response.text
    assert "id" in response.json()

    login = await client.post(
        "/ledger/auth/login",
        data={"username": payload["email"], "password": payload["password"]},
    )
    assert login.status_code == 200, login.text

    failed_login = await client.post(
        "/ledger/auth/login",
        data={"username": payload["email"], "password": "wrong_password"},
    )
    assert failed_login.status_code == 400


@pytest.mark.asyncio
async def test_deposit_and_idempotency(client: AsyncClient):
    account_id, headers = await _create_account(client)
    payload = {
        "idempotency_key": str(uuid4()),
        "amount": 50,
        "type": "DEPOSIT",
        "account_id": account_id,
    }

    first = await client.post("/ledger/transactions", json=payload, headers=headers)
    assert first.status_code == 201, first.text

    repeated = await client.post("/ledger/transactions", json=payload, headers=headers)
    assert repeated.status_code == 201, repeated.text
    assert repeated.headers.get("x-idempotency-hit") == "true"

    balance = await client.get(
        f"/ledger/accounts/{account_id}/balance", headers=headers
    )
    assert balance.status_code == 200, balance.text
    assert balance.json()["balance"] == 50


@pytest.mark.asyncio
async def test_transfer_flow(client: AsyncClient):
    source_id, source_headers = await _create_account(client)
    destination_id, destination_headers = await _create_account(client)

    deposit = await client.post(
        "/ledger/transactions",
        json={
            "idempotency_key": str(uuid4()),
            "amount": 100,
            "type": "DEPOSIT",
            "account_id": source_id,
        },
        headers=source_headers,
    )
    assert deposit.status_code == 201, deposit.text

    transfer = await client.post(
        "/ledger/transfers",
        json={
            "idempotency_key": str(uuid4()),
            "amount": 40,
            "from_account_id": source_id,
            "to_account_id": destination_id,
        },
        headers=source_headers,
    )
    assert transfer.status_code == 201, transfer.text

    source_balance = await client.get(
        f"/ledger/accounts/{source_id}/balance", headers=source_headers
    )
    destination_balance = await client.get(
        f"/ledger/accounts/{destination_id}/balance", headers=destination_headers
    )
    assert source_balance.json()["balance"] == 60
    assert destination_balance.json()["balance"] == 40


@pytest.mark.asyncio
async def test_insufficient_funds(client: AsyncClient):
    account_id, headers = await _create_account(client)
    response = await client.post(
        "/ledger/transactions",
        json={
            "idempotency_key": str(uuid4()),
            "amount": 100,
            "type": "WITHDRAW",
            "account_id": account_id,
        },
        headers=headers,
    )

    assert response.status_code == 422
    assert "Saldo insuficiente" in response.json()["detail"]
