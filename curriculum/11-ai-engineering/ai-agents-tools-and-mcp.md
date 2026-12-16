# AI Agents, Structured Outputs, Tool Calling, ReAct & MCP (`ai-agents-tools-and-mcp`)

- **ID Topik:** `ai-agents-tools-and-mcp` | **Domain:** `11-ai-engineering` | **Tier:** Advanced
- **Prasyarat:** `ai-rag-and-vector-retrieval`, `be-http-rest-api-architecture`

---

## 1. Tujuan Belajar

1. **Workflow vs Agent:** Tahu kapan cukup memakai *deterministic workflow* (lebih murah & stabil) vs kapan benar-benar butuh *agent loop* (`ReAct`).
2. **Kontrak Tool & *Structured Output*:** Memaksa keluaran model lolos validasi skema (`Zod`/`Pydantic`), membatasi *step budget*, dan menangani error tool dengan elegan.
3. **Model Context Protocol (`MCP`):** Membangun server/klien MCP dengan otorisasi RBAC dan prinsip *least privilege*.

---

## 2. Aturan Arsitek untuk Agent Produksi

Perlakukan LLM yang memanggil tool seperti **klien eksternal yang tidak deterministik**. Setiap tool harus punya validasi input ketat, *timeout*, *idempotency* untuk aksi tulis, serta batas langkah maksimum (*max steps*) agar agent tidak berputar-putar menghabiskan kuota token.

---

## 3. Sumber & Lisensi

- *Kurikulum inti:* `microsoft/ai-agents-for-beginners` (`MIT`), `microsoft/mcp-for-beginners` (`MIT`), `walkinglabs/learn-harness-engineering` (`MIT`), & `PaulDuvall/ai-development-patterns` (`MIT`).
- *Paper wajib di arsip:* *ReAct*, *Toolformer*, *MemGPT*, *SWE-agent*, & UC Berkeley *LLM Agents MOOC* di [Perpustakaan AI Engineer](../../docs/curriculum/ai-engineer/README.md); sintesis oleh Engineering Academy (`MIT`).
