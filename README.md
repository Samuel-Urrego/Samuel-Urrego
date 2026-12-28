<p align="center">
  <img src="banner.png" alt="Samuel Urrego — Software Engineer: secure FastAPI backends, LLM &amp; RAG systems, and Rust tooling for AI delivery. Stack index: Python (Araxys, ChatBotVectorialDB — FastAPI, RAG, Pydantic), Rust (Nix — CLI, TUI, agents, skills), TypeScript (Astro, React, Fastify), .NET / SQL (SQLSERVERMCP, Blazor), 3D / CG product visualisation with a Rust path tracer + 3D pipeline." width="100%" />
</p>

<p align="center">
  <a href="https://port-folio-murex-mu.vercel.app"><img src="https://img.shields.io/badge/Portfolio-port--folio--murex--mu.vercel.app-E3B55E?style=for-the-badge&logo=vercel&logoColor=0B0D10" alt="Portfolio" /></a>
  <a href="mailto:urregodev@gmail.com"><img src="https://img.shields.io/badge/Email-urregodev%40gmail.com-E3B55E?style=for-the-badge&logo=gmail&logoColor=0B0D10" alt="Email" /></a>
  <a href="https://www.linkedin.com/in/samuel-esteban-urrego-valencia-8a9b9126a/"><img src="https://img.shields.io/badge/LinkedIn-Samuel%20Urrego-0A66C2?style=for-the-badge&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/Samuel-Urrego"><img src="https://img.shields.io/badge/GitHub-Samuel--Urrego-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
</p>

<h3 align="center">I build secure Python/FastAPI backends and LLM/RAG systems — and the Rust tooling that keeps AI-assisted delivery disciplined.</h3>

<p align="center">
  Based in Colombia (UTC−5) · open to remote roles.<br/>
  Targeting <b>Backend Engineer (Python/FastAPI + LLM/RAG)</b> · <b>Forward-Deployed / AI Solutions Engineer</b> ·
  <b>Software Engineer (Rust or C#/.NET backend)</b> · <b>Full-Stack Engineer (Python + React/TypeScript)</b>.<br/>
  I also render my own 3D/CG product visuals with a private <b>Rust path tracer</b> and Python pipeline.
</p>

---

## Flagship work

| Project | What it is right now |
|---|---|
| **[Araxys](https://github.com/Samuel-Urrego/Araxys)** `v0.14.0` | Python security middleware for FastAPI, published on PyPI: authentication and access control (JWT, OAuth2/OIDC, API keys, MFA, WebAuthn, RBAC, sessions), rate limiting and honeypots, input hardening (XSS/SQLi sanitization, prompt-injection and malware guards, XXE), security-headers audit, AWS WAF bridge, threat intelligence, GraphQL security, secrets rotation and AES-256-GCM encrypted audit logging — with optional Redis, OpenTelemetry and Prometheus integrations. |
| **[Nix](https://github.com/Samuel-Urrego/Nix)** `v0.3.0` | My open-source stack for agentic, disciplined software delivery — a Rust workspace (`nix-core` + `nix-ai`) that ships one native CLI/TUI binary, no Node runtime. Built around spec-driven development, strict TDD, reviewer gates, adversarial *Judgment Day* review and persistent memory, with a catalog of agents and skills for AI-assisted work. |
| **Vemova** *(private repo)* | E-commerce platform for a Colombian jewellery brand (925 silver & 18k gold), live at **[vemova.com.co](https://vemova.com.co)**: React 19 + Vite storefront with a Three.js 3D collection viewer, own-CSS back-office, and a Fastify 5 + Drizzle + MySQL API that goes through whitelisted stored procedures. CI runs the test suite against a MySQL service. |

---

## What I do

| Backend & APIs | LLM, RAG & AI agents |
|---|---|
| Typed **Python/FastAPI** services with Pydantic v2 and REST APIs, **Fastify** APIs on MySQL, **.NET 10** services and typed SQL Server data access (Dapper, stored procedures, ODBC). Contracts and boundaries first — services you can test without the network. | **RAG pipelines** (LangChain, Pinecone vector store, 2048-dim OpenAI embeddings, GPT-4o-mini), **MCP servers** that let agents inspect real databases, and agentic delivery tooling: specs, tests, review gates, persistent memory and repeatable workflows. |

| Security engineering | Full-stack & 3D product |
|---|---|
| Secure-by-default building blocks for FastAPI: **JWT/OAuth2/OIDC** auth, RBAC, MFA and WebAuthn, rate limiting, input sanitization, prompt-injection guards, secrets rotation and encrypted audit trails — packaged as a library instead of copy-pasted middleware. | **React 19** apps, **Three.js** product viewers, **Astro + TypeScript** docs and portfolio sites, and a **3D/CG pipeline** — private Rust CPU path tracer plus Python tooling for modelling, look-dev, rendering and visual QA. |

---

## How I work

- **Spec before code.** Behaviour and contracts are written down first (SDD), so changes are designed instead of improvised.
- **Tests are part of delivery.** Strict TDD on new work; automated tests are the regression gate, not the finish line.
- **Gates before merge.** Reviewer passes and an adversarial second look (*Judgment Day*) on risky changes — verification over vibes.
- **Memory that survives sessions.** Decisions, constraints and context are persisted with Engram so the next session starts informed, not blind.
- **Bilingual delivery.** English and Spanish — the portfolio ships an EN/ES switch, and docs and READMEs are written for international teams.

---

## Featured projects

<table>
<tr>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/ChatBotVectorialDB">ChatBotVectorialDB</a></h3>
  <p>RAG backend for regulatory and legal document Q&amp;A: FastAPI + LangChain over a Pinecone vector store (2048-dim OpenAI embeddings), PyPDF ingestion, and a GPT-4o-mini answering chain with a strict corporate prompt.</p>
  <p>
    <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white" alt="LangChain" />
    <img src="https://img.shields.io/badge/Pinecone%20vector%20store-1B1B1B?style=flat-square" alt="Pinecone vector store" />
    <img src="https://img.shields.io/badge/OpenAI-412991?style=flat-square" alt="OpenAI" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/ChatBotVectorialDB">Repository</a></p>
</td>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/Singularity">Singularity</a></h3>
  <p>SQL Server stored procedures → Pydantic v2 models, automatically. Connect, introspect, and get a typed model at runtime or as generated Python code you can commit — typed data access for Python and AI agents.</p>
  <p>
    <img src="https://img.shields.io/pypi/v/singularitysql?style=flat-square&label=pypi&color=E3B55E" alt="SingularitySQL on PyPI" />
    <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/SQL%20Server-CC2927?style=flat-square" alt="SQL Server" />
    <img src="https://img.shields.io/badge/Pydantic%20v2-E92063?style=flat-square&logo=pydantic&logoColor=white" alt="Pydantic v2" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/Singularity">Repository</a> · <a href="https://pypi.org/project/singularitysql/">PyPI</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/SQLSERVERMCP">SQLSERVERMCP</a></h3>
  <p>Model Context Protocol server for SQL Server, built on .NET 10 with the official MCP SDK. Gives AI agents eight read-only tools for schemas, indexes and stored procedures, plus guarded SELECT/WITH queries.</p>
  <p>
    <img src="https://img.shields.io/badge/.NET%2010-512BD4?style=flat-square&logo=dotnet&logoColor=white" alt=".NET 10" />
    <img src="https://img.shields.io/badge/C%23-512BD4?style=flat-square&logo=dotnet&logoColor=white" alt="C#" />
    <img src="https://img.shields.io/badge/MCP-1F2937?style=flat-square&logo=modelcontextprotocol&logoColor=white" alt="MCP" />
    <img src="https://img.shields.io/badge/SQL%20Server-CC2927?style=flat-square" alt="SQL Server" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/SQLSERVERMCP">Repository</a></p>
</td>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/PortFolio">PortFolio</a></h3>
  <p>Bilingual (EN/ES) portfolio and terminal-style case-study site built with Astro, Tailwind CSS and TypeScript — atomic components, native i18n routing and a static build deployed on Vercel.</p>
  <p>
    <img src="https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/PortFolio">Repository</a> · <a href="https://port-folio-murex-mu.vercel.app">Live</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/Araxys-Web">Araxys-Web</a></h3>
  <p>Official documentation site for Araxys: Astro 6 + Tailwind CSS v4, Pagefind offline search, dark-first layout and 22+ security module guides. Deployed on Vercel.</p>
  <p>
    <img src="https://img.shields.io/badge/Astro%206-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 6" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS%20v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Pagefind-FF6B6B?style=flat-square" alt="Pagefind" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/Araxys-Web">Repository</a> · <a href="https://araxys-web.vercel.app">Live</a></p>
</td>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/Capacitaciones-SST">Capacitaciones-SST</a></h3>
  <p>Occupational health &amp; safety (SST) training web app: courses, quizzes, results and an admin area for questions. React 19 + Vite on Supabase auth and data, deployed on Vercel.</p>
  <p>
    <img src="https://img.shields.io/badge/React%2019-61DAFB?style=flat-square&logo=react&logoColor=0B0D10" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/Capacitaciones-SST">Repository</a> · <a href="https://capacitaciones-sst-zeta.vercel.app">Live</a></p>
</td>
</tr>
</table>

---

## In design — specs first, no code yet

These are product specs and architecture documents I wrote in December 2026. They are **not shipped** and have no public code yet; I list them so you can see where the stack is heading.

| Project | What the spec covers | Stack (planned) |
|---|---|---|
| **Jisha** | Self-hostable, API-first RAG support agent grounded in technical documentation: answers only from retrieved evidence, cites the exact passage, refuses when evidence is weak and escalates with a structured handoff. Hybrid retrieval + rerank, claim-level evals, PII scrubbing, layered prompt-injection defence, observability. | Python, FastAPI, Pydantic v2, PostgreSQL + pgvector, LangGraph, Next.js |
| **Tenkai** | Agent-first deployment control plane for a VPS fleet: outbound-only Rust agent with mTLS, signed typed commands, blue-green releases with instant rollback, encrypted secrets and audit trail. | Rust (Axum, Tokio, tonic gRPC), PostgreSQL, React 19, Tauri 2, Docker, Traefik |
| **Kanshi** | Self-hosted control centre for background jobs across languages: retries, dead-letter queue, schedules, alerts, Prometheus metrics and a real-time dashboard. | TypeScript, Fastify 5, Drizzle, PostgreSQL, React 19, Prometheus |
| **Seiton** | Multi-tenant, offline-first inventory, orders and invoicing for small distributors and shops (DIAN e-invoicing adapter): append-only stock ledger, row-level-security tenancy, RBAC/passkeys. | Tauri 2 (Rust) + React, Expo React Native, Astro, NestJS on Fastify, PostgreSQL, Docker Compose |

---

## Tech stack

**Languages**

![Rust](https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=0B0D10)
![C%23](https://img.shields.io/badge/C%23-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-CC2927?style=flat-square)

**Backend & APIs**

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Pydantic v2](https://img.shields.io/badge/Pydantic%20v2-E92063?style=flat-square&logo=pydantic&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-000000?style=flat-square&logo=fastify&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![.NET 10](https://img.shields.io/badge/.NET%2010-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![Blazor](https://img.shields.io/badge/Blazor-512BD4?style=flat-square&logo=blazor&logoColor=white)
![Dapper](https://img.shields.io/badge/Dapper-1F2937?style=flat-square)
![Stored procedures](https://img.shields.io/badge/Stored%20procedures-1F2937?style=flat-square)

**Data**

![SQL Server](https://img.shields.io/badge/SQL%20Server-CC2927?style=flat-square)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![Pinecone](https://img.shields.io/badge/Pinecone-1B1B1B?style=flat-square)
![Drizzle ORM](https://img.shields.io/badge/Drizzle%20ORM-C5F74F?style=flat-square&logoColor=0B0D10)
![ODBC](https://img.shields.io/badge/ODBC-1F2937?style=flat-square)

**Frontend & product**

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)
![React 19](https://img.shields.io/badge/React%2019-61DAFB?style=flat-square&logo=react&logoColor=0B0D10)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-2D3748?style=flat-square)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

**AI, security & delivery**

![MCP](https://img.shields.io/badge/MCP-1F2937?style=flat-square&logo=modelcontextprotocol&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat-square)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![OAuth2 / OIDC](https://img.shields.io/badge/OAuth2%20%2F%20OIDC-1F2937?style=flat-square)
![RBAC](https://img.shields.io/badge/RBAC-1F2937?style=flat-square)
![WebAuthn](https://img.shields.io/badge/WebAuthn-1F2937?style=flat-square)
![AES-256-GCM](https://img.shields.io/badge/AES--256--GCM-1F2937?style=flat-square)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![3D / CG pipeline](https://img.shields.io/badge/3D%20%2F%20CG%20pipeline-E3B55E?style=flat-square&logoColor=0B0D10)
![SDD / TDD / Review gates](https://img.shields.io/badge/SDD%20%2F%20TDD%20%2F%20Review%20gates-1F2937?style=flat-square)

**Observability hooks — optional integrations shipped in Araxys**

![OpenTelemetry](https://img.shields.io/badge/OpenTelemetry%20(optional)-3C3C3C?style=flat-square&logo=opentelemetry&logoColor=white)
![Prometheus](https://img.shields.io/badge/Prometheus%20(optional)-E6522C?style=flat-square&logo=prometheus&logoColor=white)

---

## Contact

| | |
|---|---|
| **Email** | [urregodev@gmail.com](mailto:urregodev@gmail.com) |
| **LinkedIn** | [Samuel Esteban Urrego Valencia](https://www.linkedin.com/in/samuel-esteban-urrego-valencia-8a9b9126a/) |
| **Portfolio** | [port-folio-murex-mu.vercel.app](https://port-folio-murex-mu.vercel.app) |
| **GitHub** | [github.com/Samuel-Urrego](https://github.com/Samuel-Urrego) — 10 public repositories, including [n8nWorkflows](https://github.com/Samuel-Urrego/n8nWorkflows) for workflow automation |
| **Location** | Colombia (UTC−5) · open to remote roles |

<sub>Banner is rendered from source: <a href="assets/banner/banner.html"><code>assets/banner/banner.html</code></a> → <code>node assets/banner/render.mjs</code>.</sub>
