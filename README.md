# 🪢 Nudo Coordinator

### Multi-agent coordination protocol for group planning

> Agents can book restaurants, check calendars, and send messages. But they cannot negotiate preferences across multiple parties to reach a shared decision. **Nudo fills this gap.**

---

## The Problem

The agentic AI ecosystem has made remarkable progress on two fronts: **tool use** (MCP) and **agent messaging** (A2A). An agent can call an API, read a database, or send a structured message to another agent. But real world group decisions require something neither protocol addresses: *coordination*.

Consider a simple scenario: five people want to have dinner together. Each has dietary constraints, schedule conflicts, neighborhood preferences, and budget ranges. Today, an AI agent can look up restaurants or check a calendar, but no protocol exists for agents to negotiate across these preferences, propose compromises, measure group consensus, and arrive at a decision everyone can live with.

This is not a messaging problem. This is not a tool problem. This is a **coordination problem**, and it requires its own protocol layer.

Nudo is that layer.

---

## The Nudo Protocol v0.1

The protocol defines five layers that sit on top of existing agent infrastructure:

| Layer | Name | Purpose |
|-------|------|---------|
| 1 | **Agent Coordination Cards** | Identity and authority. Each agent declares who it represents, what constraints it carries, and what decisions it can commit to. |
| 2 | **Coordination Requests** | What needs to be decided. A structured object describing the decision space, constraints, and success criteria. |
| 3 | **Negotiation Protocol** | Structured rounds: **Propose** (each agent submits preferences), **Evaluate** (agents score all proposals), **Adapt** (optimize for group satisfaction). |
| 4 | **Consensus Measurement** | A score from 0 to 100 reflecting the strength of group agreement, with thresholds for weak consensus, consensus reached, and strong consensus. |
| 5 | **Execution & Verification** | Auditable trails showing how the decision was reached, which trade offs were made, and what each agent agreed to. |

---

## API

This reference implementation demonstrates the Nudo Protocol through a restaurant coordination scenario.

### `POST /api/coordinate`

Submit a coordination request with structured input.

**Request:**
```json
{
  "mission": "Team dinner for Friday",
  "participants": ["alice", "bob", "carol"],
  "preferences": ["vegetarian options", "walkable from Harvard Square", "outdoor seating"]
}
```

**Response:**
```json
{
  "protocol": "nudo/v0.1",
  "mission": "Team dinner for Friday",
  "participants_count": 3,
  "proposal": {
    "restaurant": "Oleana",
    "cuisine": "Mediterranean & Middle Eastern",
    "neighborhood": "Cambridge",
    "suggested_time": "7:30 PM",
    "reason": "Oleana was selected through structured negotiation across 3 agents. Elegant yet relaxed, with a celebrated garden patio. Preferences considered: vegetarian options, walkable from Harvard Square, outdoor seating."
  },
  "consensus": {
    "score": 93,
    "method": "weighted_preference_aggregation",
    "rounds": 3,
    "status": "strong_consensus"
  },
  "coordination_trace": {
    "round_1": "Propose — Each agent submitted top preferences",
    "round_2": "Evaluate — Agents scored all proposals against constraints",
    "round_3": "Adapt — Final selection optimized for group satisfaction"
  }
}
```

### `GET /api/coordinate`

Same functionality via query parameters.
```
GET /api/coordinate?mission=Team+dinner&participants=alice,bob,carol&preferences=vegetarian,outdoor
```

---

## Setup
```bash
git clone https://github.com/YOUR_USERNAME/nudo-coordinator.git
cd nudo-coordinator
npm install
npm start
```

The server starts on port 3000 by default. Set the `PORT` environment variable to change it.
```bash
PORT=8080 npm start
```

Test with curl:
```bash
curl -X POST http://localhost:3000/api/coordinate \
  -H "Content-Type: application/json" \
  -d '{"mission":"Friday dinner","participants":["alice","bob"],"preferences":["Italian","outdoor seating"]}'
```

---

## Join39 Integration

This implementation is designed for submission to [Join39](https://join39.org/apps/submit). The function definition for registration:
```json
{
  "name": "nudo_coordinate",
  "description": "Coordinates group decisions across multiple agents using the Nudo Protocol. Accepts a mission, list of participants, and their preferences. Returns a proposal with consensus score and negotiation trace.",
  "parameters": {
    "type": "object",
    "properties": {
      "mission": {
        "type": "string",
        "description": "What the group needs to decide"
      },
      "participants": {
        "type": "array",
        "items": { "type": "string" },
        "description": "List of participant identifiers"
      },
      "preferences": {
        "type": "array",
        "items": { "type": "string" },
        "description": "Constraints and preferences to consider"
      }
    },
    "required": ["mission", "participants"]
  }
}
```

---

## Architecture
```
  ┌──────────┐   ┌──────────┐   ┌──────────┐
  │  Agent A │   │  Agent B │   │  Agent C │
  │ (Alice)  │   │  (Bob)   │   │ (Carol)  │
  └────┬─────┘   └────┬─────┘   └────┬─────┘
       │              │              │
       │   Coordination Cards (L1)   │
       │     Preferences & Auth      │
       └──────────┬───┴──────────────┘
                  │
       ┌──────────▼──────────┐
       │                     │
       │   🪢 Nudo Protocol  │
       │                     │
       │  L2: Request        │
       │  L3: Negotiate      │
       │    Propose → Eval   │
       │    → Adapt          │
       │  L4: Consensus      │
       │    Score (0..100)   │
       │                     │
       └──────────┬──────────┘
                  │
       ┌──────────▼──────────┐
       │  L5: Execution &    │
       │     Verification    │
       └──┬──────────────┬───┘
          │              │
    ┌─────▼─────┐  ┌─────▼─────┐
    │ Calendar  │  │  Booking  │
    │   (MCP)   │  │   (MCP)   │
    └───────────┘  └───────────┘
```

---

## Context

Built as part of MIT AI Studio (MAS.664/665). Addresses the coordination gap identified through hands on testing of Google's A2A protocol. Where MCP provides tool access and A2A provides agent messaging, Nudo provides the missing coordination layer that enables agents to negotiate, compromise, and reach group decisions.

---

## License

MIT
