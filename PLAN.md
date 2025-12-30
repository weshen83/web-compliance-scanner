# PLAN.md - Web Compliance Scanner Lead Magnet MVP

## Phase 2: From Prototype to Product
This plan focuses on transforming the functional scanner into a high-intent lead generation engine.

## Core Objectives

### 1. Smart UX & Reliability
- **Input Normalization**: Support `domain.com` and `http://domain.com` by auto-converting to `https://`.
- **Validation**: Ensure inputs follow standard URL/Domain patterns.

### 2. High-Trust Reporting (The "Product")
- **Visual Dashboard**: Replace raw data with a professional report.
- **Risk Score Gauge**: Centerpiece numeric score (0-100) with traffic-light coloring.
- **Categorized Results**: Group into "Critical Risk," "Serious Risk," and "Moderate Risk."
- **Institutional Design**: Neutral colors ("Credit Report" feel) to maximize perceived authority and risk.

### 3. Lead Generation (The "Gated" Model)
- **Gated Details**: Show summary for free; require email for "Full PDF Report."
- **CTA**: "Get Help Fixing These Issues" to identify high-intent leads for agencies.

### 4. Self-Compliance (Dogfooding)
- **WCAG 2.1 AA Checklist**:
    - Proper aria-labels for all inputs.
    - Focus states (ring) for keyboard accessibility.
    - High contrast text (4.5:1 ratio).
    - Semantic HTML structure (`<main>`, `<nav>`, `<h1>`).

## Implementation Tasks

### 1. Frontend: Dashboard Upgrade
- [ ] Implement `handleScan` URL normalization logic.
- [ ] Create `ReportHeader`, `RiskSummary`, and `IssueList` components.
- [ ] Design and implement the "Email Lead" Modal.
- [ ] Audit and fix self-accessibility issues.

### 2. Branding & Content
- [ ] Implement "Above the Fold" copy from `The Perfect MVP Website Structure.md`.
- [ ] Add "Scanning..." perceived-value delay (optional/simulated).

---
**Status**: Transitioning to Phase 2.
