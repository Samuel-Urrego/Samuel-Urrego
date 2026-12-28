<p align="center">
  <img src="banner.png" alt="Samuel Urrego — Software Engineer: backend systems, AI engineering and security software. Stack index: Rust (Nix), Python (Araxys, Singularity, RAG), TypeScript (Astro, React, Fastify), .NET / SQL (SQLSERVERMCP, Blazor), 3D / CG product visualisation." width="100%" />
</p>

<p align="center">
  <a href="https://port-folio-murex-mu.vercel.app"><img src="https://img.shields.io/badge/Portfolio-port--folio--murex--mu.vercel.app-E3B55E?style=for-the-badge&logo=vercel&logoColor=0B0D10" alt="Portfolio" /></a>
  <a href="mailto:urregodev@gmail.com"><img src="https://img.shields.io/badge/Email-urregodev%40gmail.com-E3B55E?style=for-the-badge&logo=gmail&logoColor=0B0D10" alt="Email" /></a>
  <a href="https://www.linkedin.com/in/samuel-esteban-urrego-valencia-8a9b9126a/"><img src="https://img.shields.io/badge/LinkedIn-Samuel%20Urrego-0A66C2?style=for-the-badge&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/Samuel-Urrego"><img src="https://img.shields.io/badge/GitHub-Samuel--Urrego-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
</p>

<h3 align="center">Software engineer building backend systems, AI engineering tooling and security software.</h3>

<p align="center">
  Based in Colombia (UTC−5) · open to remote <b>Backend</b>, <b>AI Engineering</b> and <b>Full-Stack</b> roles.<br/>
  I work mostly in <b>Rust</b>, <b>Python</b> and <b>TypeScript</b>, with <b>.NET</b> and <b>SQL Server</b> where the data lives —
  and I ship the 3D/CG visuals for my products myself.
</p>

---

## Currently building

| Project | What it is right now |
|---|---|
| **[Nix](https://github.com/Samuel-Urrego/Nix)** `v0.3.0` | My open-source AI engineering stack for disciplined software delivery — a Rust workspace (`nix-core` + `nix-ai`) that ships one native CLI/TUI binary, no Node runtime. Built around spec-driven development, strict TDD, reviewer gates, adversarial *Judgment Day* review and persistent memory. |
| **[Araxys](https://github.com/Samuel-Urrego/Araxys)** `v0.14.0` | Plug-and-play security for FastAPI, published on PyPI: authentication and access control (JWT, OAuth2/OIDC, API keys, MFA, WebAuthn, RBAC, sessions), rate limiting and honeypots, input hardening (XSS/SQLi sanitization, prompt-injection and malware guards, XXE), security-headers audit, AWS WAF bridge, threat intelligence, GraphQL security, secrets rotation and AES-256-GCM encrypted audit logging. |
| **Vemova** *(private repo)* | E-commerce platform for a Colombian jewellery brand (925 silver & 18k gold), live at **[vemova.com.co](https://vemova.com.co)**: React 19 + Vite storefront with a Three.js 3D collection viewer, own-CSS back-office, and a Fastify 5 + Drizzle + MySQL API that goes through whitelisted stored procedures. CI runs the test suite against a MySQL service. |

---

## What I do

| Backend & APIs | AI engineering & tooling |
|---|---|
| Typed **FastAPI** services with Pydantic v2, **Fastify** APIs on MySQL, **.NET 10** services and **SQL Server** data access (Dapper, stored procedures, ODBC). I care about contracts, boundaries and services you can test without the network. | **MCP servers** that let agents inspect real databases, **RAG pipelines** (LangChain, Pinecone, OpenAI), and the tooling around agents: specs, tests, review gates, persistent memory and repeatable workflows. |

| Security engineering | Full-stack & 3D product |
|---|---|
| Secure-by-default building blocks for FastAPI: authentication, authorization, rate limiting, input sanitization, secrets rotation, encrypted audit trails — packaged as a library instead of copy-pasted middleware. | **Astro** docs and portfolio sites, **React 19** apps, **Three.js** product viewers, and a **3D/CG pipeline** (procedural modelling, look-dev, rendering and visual QA) for product visualisation. |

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
  <h3><a href="https://github.com/Samuel-Urrego/Nix">Nix</a></h3>
  <p>Open-source AI engineering stack for disciplined software delivery: SDD, strict TDD, reviewers, Judgment Day and persistent memory in a single native Rust CLI/TUI.</p>
  <p>
    <img src="https://img.shields.io/github/v/release/Samuel-Urrego/Nix?style=flat-square&label=release&color=E3B55E" alt="Nix release" />
    <img src="https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white" alt="Rust" />
    <img src="https://img.shields.io/badge/CLI%20%2F%20TUI-1F2937?style=flat-square" alt="CLI / TUI" />
    <img src="https://img.shields.io/badge/license-MIT-3DA639?style=flat-square" alt="MIT" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/Nix">Repository</a> · <a href="https://github.com/Samuel-Urrego/Nix/releases">Releases</a></p>
</td>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/Araxys">Araxys</a></h3>
  <p>Plug-and-play security library for FastAPI — 20+ modules covering auth, access control, rate limiting, input protection, threat intelligence and encrypted audit logs.</p>
  <p>
    <img src="https://img.shields.io/pypi/v/araxys?style=flat-square&label=pypi&color=E3B55E" alt="Araxys on PyPI" />
    <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/Pydantic%20v2-E92063?style=flat-square&logo=pydantic&logoColor=white" alt="Pydantic v2" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/Araxys">Repository</a> · <a href="https://pypi.org/project/araxys/">PyPI</a> · <a href="https://araxys-web.vercel.app">Docs</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/Singularity">Singularity</a></h3>
  <p>SQL Server stored procedures → Pydantic v2 models, automatically. Connect, introspect, and get a typed model at runtime or as generated Python code you can commit.</p>
  <p>
    <img src="https://img.shields.io/pypi/v/singularitysql?style=flat-square&label=pypi&color=E3B55E" alt="SingularitySQL on PyPI" />
    <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/SQL%20Server-CC2927?style=flat-square" alt="SQL Server" />
    <img src="https://img.shields.io/badge/Pydantic%20v2-E92063?style=flat-square&logo=pydantic&logoColor=white" alt="Pydantic v2" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/Singularity">Repository</a> · <a href="https://pypi.org/project/singularitysql/">PyPI</a></p>
</td>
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
</tr>
<tr>
<td width="50%" valign="top">
  <h3><a href="https://github.com/Samuel-Urrego/ChatBotVectorialDB">ChatBotVectorialDB</a></h3>
  <p>RAG backend for regulatory and legal document Q&amp;A: FastAPI + LangChain orchestration, PyPDF ingestion, 2048-dim OpenAI embeddings stored in Pinecone, and a GPT-4o-mini answering chain with a strict corporate prompt.</p>
  <p>
    <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white" alt="LangChain" />
    <img src="https://img.shields.io/badge/Pinecone-1B1B1B?style=flat-square" alt="Pinecone" />
    <img src="https://img.shields.io/badge/OpenAI-412991?style=flat-square" alt="OpenAI" />
  </p>
  <p><a href="https://github.com/Samuel-Urrego/ChatBotVectorialDB">Repository</a></p>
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
