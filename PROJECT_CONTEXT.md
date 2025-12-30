# PROJECT: Web-Compliance-Scanner (MVP)

## 1. HIGH-LEVEL GOAL
We are building a "Free Tier" MVP that scans websites for WCAG 2.1 accessibility issues.
- **Goal:** Capture high-intent leads for an agency by offering free scans.
- **Constraint:** MUST run on **Google Cloud Free Tier** (e2-micro instance) and **Firebase Hosting** (Free Spark Plan).
- **Budget:** $0/month.

## 2. ARCHITECTURE (Strict Adherence Required)

### THE BACKEND (The "Brain")
- **Hosting:** Google Compute Engine (`e2-micro`: 2 vCPU, 1 GB RAM).
- **OS:** Ubuntu 20.04 LTS.
- **Runtime:** Node.js (Express).
- **Critical Constraint:** - The server only has 1GB RAM.
  - **Puppeteer** (Chrome) is heavy. You MUST use `--no-sandbox` and `--disable-dev-shm-usage`.
  - **Concurrency:** We can only run **1 scan at a time**. You must implement a simple "Mutex Lock" in memory. If a scan is running, reject new requests with 503.
- **Database:** None for MVP. Return JSON results directly. (Future: Airtable).

### THE FRONTEND (The "Face")
- **Hosting:** Firebase Hosting (Static Export).
- **Framework:** Next.js 14 (App Router).
- **Mode:** `output: 'export'` (Static HTML/CSS/JS).
- **Design:** Clean, high-trust, "Enterprise SaaS" aesthetic (Tailwind CSS).
- **Flow:** User enters URL -> Polls Backend -> Displays Risk Score Card.

## 3. FILE STRUCTURE
/root
  ├── backend/       # Node.js Express API
  ├── frontend/      # Next.js Static App
  └── scripts/       # Deployment scripts

## 4. OPERATIONAL RULES
- **Swap File:** The backend setup script MUST create a 2GB Swap file, or Chrome will crash the server.
- **Dependencies:** Use `puppeteer` (not `puppeteer-core` unless necessary) and `pa11y`.
- **Validation:** Always validate the URL format before scanning.