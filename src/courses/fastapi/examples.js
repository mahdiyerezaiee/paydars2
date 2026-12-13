export const healthApp = `from fastapi import FastAPI

app = FastAPI(title="Support API")


@app.get("/health")
def health():
    return {"status": "ok"}
`

export const statusRoute = `

@app.get("/status")
def service_status():
    return {"service": "support"}
`

export const lookupRoute = `

@app.get("/tickets/{ticket_id}")
def get_ticket(ticket_id: int):
    return {"id": ticket_id}
`

export const filterRoute = `

@app.get("/tickets")
def list_tickets(
    limit: Annotated[int, Query(ge=1, le=20)] = 10,
    priority: Literal["low", "normal", "high"] | None = None,
):
    items = list(tickets.values())
    if priority is not None:
        items = [ticket for ticket in items if ticket.priority == priority]
    return items[:limit]
`

const ticketModels = `

class TicketCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=3, max_length=80)
    message: str = Field(min_length=5, max_length=1000)
    priority: Literal["low", "normal", "high"] = "normal"


class Ticket(TicketCreate):
    id: int
`

export const ticketStarter = `from itertools import count
from typing import Annotated, Literal

from fastapi import FastAPI, HTTPException, Query, status
from pydantic import BaseModel, ConfigDict, Field

app = FastAPI(title="Support API")
${ticketModels}

tickets: dict[int, Ticket] = {}
ticket_ids = count(1)


@app.get("/health")
def health():
    return {"status": "ok"}
`

export const createRoute = `

@app.post("/tickets", response_model=Ticket, status_code=status.HTTP_201_CREATED)
def create_ticket(payload: TicketCreate):
    ticket_id = next(ticket_ids)
    ticket = Ticket(id=ticket_id, **payload.model_dump())
    tickets[ticket_id] = ticket
    return ticket
`

export const getRoute = `

@app.get("/tickets/{ticket_id}", response_model=Ticket)
def get_ticket(ticket_id: int):
    ticket = tickets.get(ticket_id)
    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")
    return ticket
`

export const createTest = `from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_create_and_read_ticket():
    body = {"title": "ورود به حساب", "message": "صفحه ورود باز نمی‌شود"}
    created = client.post("/tickets", json=body)
    assert created.status_code == 201
    ticket = created.json()
    assert ticket["priority"] == "normal"

    response = client.get(f"/tickets/{ticket['id']}")
    assert response.status_code == 200
    assert response.json() == ticket
`

export const errorTests = `

def test_rejects_blank_title():
    body = {"title": "   ", "message": "صفحه ورود باز نمی‌شود"}
    response = client.post("/tickets", json=body)
    assert response.status_code == 422
    errors = response.json()["detail"]
    assert any(error["loc"] == ["body", "title"] for error in errors)


def test_missing_ticket():
    response = client.get("/tickets/-1")
    assert response.status_code == 404
    assert response.json() == {"detail": "Ticket not found"}
`

export const dockerfile = `FROM python:3.12-slim
WORKDIR /app

COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt

COPY main.py .
RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
`
