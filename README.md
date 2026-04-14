# website-template agent

Express server that mirrors the n8n workflow JSON exactly:

```
Webhook → Edit Fields → Build Prompt → GPT-4o-mini → Parse JSON → Response
```

## Files

| File | Purpose |
|------|---------|
| `server.js` | The main server (runs on port 3000) |
| `generate.js` | CLI to generate all 5 pages and save as HTML |

## Setup

No npm install needed — uses Node.js built-ins only (`http`, `https`, `fs`).

Requires **Node.js 16+** and an **OpenAI API key**.

## Run the server

```bash
OPENAI_API_KEY=sk-... node server.js
```

## Generate pages via CLI

With the server running, in a second terminal:

```bash
node generate.js
```

Saves `index.html`, `about.html`, `services.html`, `projects.html`, `contact.html` to `./output/`.

## API

### POST /generate-template

**Request body:**
```json
{
  "title": "Acme Construction",
  "business_type": "Construction/Industrial",
  "page_names": ["index", "about", "services", "projects", "contact"],
  "current_page": "index.html",
  "all_pages": "index.html, about.html, services.html, projects.html, contact.html",
  "requirements": "Dark navy theme, bilingual Spanish/English"
}
```

**Response:**
```json
{
  "filename": "index.html",
  "page_title": "Home",
  "sections": ["Hero", "Trust Bar", "Services", "..."],
  "html": "<!DOCTYPE html>...</html>"
}
```

### GET /health

Returns `{ "status": "ok", "model": "gpt-4o-mini" }`.

## Supported page types

| `current_page` | Sections generated |
|---|---|
| `index.html` | Hero, Trust Bar, Services, Why Choose Us, Stats, Projects, How It Works, Testimonials, CTA |
| `about.html` | Page Hero, Company Story, Mission/Vision/Values, Stats, Team, Timeline, CTA |
| `services.html` | Page Hero, Services Grid, Service Deep Dive, Process, Pricing, FAQ, CTA |
| `projects.html` | Page Hero, Filter Bar, Projects Grid, Results, Industries, CTA |
| `contact.html` | Page Hero, Contact Form + Info, Map, Why Contact, Quick FAQ |

## Business type → brand colors

| Business type | Primary color |
|---|---|
| Construction/Industrial | Slate `#475569` + Orange accent |
| Tech/SaaS/Agency | Violet `#7c3aed` |
| Health/Wellness | Teal `#0d9488` |
| Food/Restaurant | Orange `#ea580c` |
| Finance/Corporate | Blue `#2563eb` |
| Creative/Arts | Pink `#db2777` |
| Education | Indigo `#4338ca` |
| Luxury/Real Estate | Navy `#1e293b` |
