# KV Concierge (kvhm-festival-assistant)

Scan-to-chat assistant for the Kennebec Valley House Music Festival. Guests scan a QR code and ask questions. Answers come only from official festival documents, with source citations.

**Status:** frontend drafted. Backend, ingestion, and evals in progress.
**Festival edition:** 2027 (date and lineup TBD). Corpus facts from the 2026 edition are marked as such until 2027 details are confirmed.

## Stack (free and open source)

- Frontend: static HTML/CSS/JS (GitHub Pages)
- Backend: FastAPI (Python)
- Vector store: Supabase with pgvector
- Embeddings: sentence-transformers (Hugging Face)
- LLM: small open model via Ollama or Hugging Face, switchable with an LLM_BACKEND setting

## API contract

- POST /chat takes {question, session_id} and returns {answer, sources[], latency_ms}
- POST /feedback takes {session_id, question, rating}

## Roadmap

- [x] Chat frontend
- [ ] Corpus (festival FAQ, venue, lineup, rules)
- [ ] Ingestion and hybrid retrieval with reranking
- [ ] Grounded answers with citations and refusals
- [ ] Query logging (latency, cost, feedback)
- [ ] Eval set (50 questions, including unanswerable and prompt-injection cases)
- [ ] Deployed backend and live URL

## Evals

| Version | Retrieval hit rate | Answer correctness | Refusal accuracy | Avg latency |
|---|---|---|---|---|
| baseline | TBD | TBD | TBD | TBD |

## Design decisions

To be filled in as the build progresses: chunking, model comparison, and tradeoffs.
