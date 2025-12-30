# [**web-compliance-scanner.com**](http://web-compliance-scanner.com)

### **Primary Positioning**

**“Automated website scans to identify potential WCAG and ADA compliance issues.”**

Supporting line (optional):

“Instant, automated checks \- not a legal determination.”

## **Homepage Headline & Subhead (Drafts)**

### **Headline**

**Check your website for accessibility and compliance issues**

### **Subhead**

Run a free automated scan against WCAG accessibility standards and identify potential ADA risk areas in seconds.

CTA:

**Scan your website**

---

## **Report Naming & Framing (Very Important for Resale)**

Our report must feel “official enough” to be forwarded.

### **Report Title**

**Website Accessibility & Compliance Scan Report**

### **Subtitle**

Automated WCAG 2.1 Accessibility Assessment

### **Metadata Block**

* Website scanned: `example.com`  
* Scan date  
* Scan type: Automated  
* Tool: Web Compliance Scanner

This gives agencies something they can comfortably attach to proposals.

---

## **5\. Email Subject Line Standardization**

You should predefine this now:

**Accessibility issues detected on your website (scan results)**

This performs well because it is:

* Non-threatening  
* Specific  
* Action-oriented

## **The Perfect MVP Website Structure**

### **Guiding Principle**

Every page must do **one of three things**:

1. Drive scans  
2. Increase perceived risk/urgency  
3. Legitimize you as a data source

Nothing else belongs in MVP.

---

### **Sitemap (MVP Only)**

**We only need 5 pages.**

```
/ (Homepage)
/scan
/report (dynamic)
/how-it-works
/for-agencies
/privacy
```

No blog. No resources hub. No consultation pages.

---

### **Page-by-Page Breakdown**

#### **1\. Homepage (Conversion-Oriented, Not Informational)**

**Primary goal:** Push visitors to `/scan`

**Above the fold**

* Headline:  
  “Check if your website is exposed to ADA / WCAG accessibility violations”  
* Subtext:  
  “Free automated scan. No installation. Results in under 10 seconds.”  
* Input: URL field \+ “Scan website” button

**Below the fold (authority \+ fear, controlled)**

* Short section:  
  “Why this matters”  
  * 3 bullets:  
    * ADA lawsuits are rising  
    * Most websites fail basic WCAG checks  
    * Automated scans reveal risk instantly  
* Disclaimer (small):  
  “Automated scan. Not legal advice.”

**CTA repeated**

* Same scan input again

Nothing else.

---

#### **2\. Scan Page (`/scan`)**

This is essentially the same input, but more explicit.

**Key elements**

* URL input  
* Optional email field (recommended, but you can test gating later)  
* Copy:  
  * “We scan your homepage against WCAG 2.1 AA criteria”  
  * “No changes made to your site”

**UX detail**

* Add a short “Scanning…” delay (5–7 seconds)  
* This materially increases perceived value

---

#### **3\. Report Page (`/report/{scan_id}`)**

This is the **core product**.

##### **What the report must show**

* Domain scanned  
* Timestamp  
* Overall “Risk Level” (Low / Medium / High)  
* Issue counts:  
  * Critical  
  * Serious  
  * Moderate  
* Top issue categories (max 5\)

##### **What it must NOT show**

* Raw HTML paths  
* Code-level fixes  
* Full technical dump

We are not fixing \- we are diagnosing.

##### **CTA block (very important)**

“Most website owners need a developer to fix these issues.  
We can connect you with professionals who specialize in ADA remediation.”

Button:

* “Get help fixing this”

This is where monetization happens downstream.

---

### How It Works (`/how-it-works`)

This page exists **only for trust**.

Simple 3-step explanation:

1. You enter a website  
2. We run an automated WCAG scan  
3. You receive a risk summary

Include:

* Technologies used (Pa11y / WCAG)  
* Clear disclaimers  
* Emphasis on automation

No long explanations.

---

### For Agencies (`/for-agencies`)

This page is **not a public page**. **NOT IN NAV MENU \- ONLY VISIBLE TO THOSE AGENCY THAT RECEIVED  THE LINK FROM US**

It is a **conversion page for partners** we already speak to.

Content:

* “We send you website owners who just discovered accessibility issues”  
* Lead types:  
  * Scan completed  
  * Severity known  
  * Domain verified  
* How delivery works:  
  * Domain  
  * Contact info (when available)  
  * Scan summary  
* Pricing model (high level, not exact)

This legitimizes our resale model.

---

## **4\. Funnel & Data Model (This Is the Real MVP)**

### **A. Core Data Objects**

We only need **three tables**.

#### **1\. Scans**

* scan\_id  
* domain  
* normalized\_domain  
* timestamp  
* total\_issues  
* critical\_issues  
* risk\_level

#### **2\. Leads**

* domain (primary key)  
* email (nullable)  
* first\_seen  
* scan\_count  
* highest\_risk\_level  
* source (outreach / organic)

#### **3\. CRM Enrichment (external)**

Handled via Clay / Attio /Google Sheets/ whatever we use.

The **domain is the join key** across everything.

---

### **B. Attribution Logic (Key Insight)**

Because we already outbound to these domains:

* If a scan happens:  
  * Match domain against outreach list  
  * Upgrade lead status → “engaged”  
* If email provided:  
  * Attach it  
* If multiple scans:  
  * Increase lead score

This is **far more reliable than form-only attribution**.

---

## **5\. Report Design (Sales-Optimized, Not Technical)**

Our report should feel like:

* A diagnostic printout  
* A risk disclosure  
* A wake-up call

Design cues:

* Neutral, institutional  
* No flashy SaaS UI  
* Simple severity bars  
* Red/yellow indicators

Think “credit report”, not “developer tool”.

---

## **6\. What We Build Now vs Later**

### **Build Now (MVP)**

* Scan input  
* Automated scan  
* Summary report  
* Domain tracking  
* CRM sync  
* Agency resale narrative

### **Explicitly Defer**

* Widgets  
* Marketplaces  
* Human audits  
* Legal jurisdiction depth  
* User accounts  
* Dashboards

---

# **Web-Compliance-Scanner**

## **Accessibility & Compliance Scan Report — v1 (MVP)**

---

## **1\. Report Design Principles (Non-Negotiable)**

Before structure, lock these rules:

1. **Diagnostic, not prescriptive**  
   * You identify issues; you do not explain how to fix them.  
2. **Plain language, not dev jargon**  
   * Business owners must understand risk, not code.  
3. **Forwardable**  
   * An agency should be able to attach this to a proposal without editing.  
4. **Risk-oriented**  
   * Severity is framed as exposure, not bug count.

---

## **2\. Report Header (Above the Fold)**

### **Section: Report Metadata**

**Label:**  
**Website Accessibility & Compliance Scan Report**

**Fields:**

* **Website scanned:** `example.com`  
* **Scan date:** `YYYY-MM-DD HH:MM (UTC)`  
* **Scan type:** Automated  
* **Standards checked:** WCAG 2.1 (Automated Checks)  
* **Tool:** Web Compliance Scanner

Small disclaimer under header (grey text):  
*This automated scan identifies potential accessibility issues. It is not a legal determination or certification.*

---

## **3\. Executive Summary (Most Important Section)**

This must be visible without scrolling.

### **Section: Compliance Risk Overview**

**Primary Label:**  
**Overall Accessibility Risk Level**

#### **Risk Levels (Exact Wording)**

* **Low**  
* **Moderate**  
* **High**  
* **Critical**

Use color carefully (yellow / orange / red). No green.

---

### **Summary Metrics (Cards or Inline)**

| Metric | Label |
| ----- | ----- |
| Total issues detected | **Accessibility issues detected** |
| Critical issues | **Critical risk issues** |
| Serious issues | **Serious risk issues** |
| Moderate issues | **Moderate risk issues** |

Important:  
**Do not show “passes” or “successes”.**  
They reduce urgency.

---

### **Plain-English Interpretation**

**Dynamic text based on risk level. Example (High):**

*This website shows multiple accessibility issues that may expose it to ADA and WCAG compliance risk. Websites with similar issue profiles often require professional remediation to reduce legal and usability exposure.*

This text should be templated per risk tier.

---

## **4\. Severity Model (Internal Logic, External Simplicity)**

### **Severity Mapping (Do Not Expose Tool Names)**

Internally (Pa11y / axe):

* Critical → WCAG Level A failures with functional impact  
* Serious → WCAG Level AA failures  
* Moderate → Best-practice or incomplete checks

Externally (Report Language):

* **Critical Risk Issues**  
* **Serious Risk Issues**  
* **Moderate Risk Issues**

Avoid:

* “Minor”  
* “Low impact”  
* “Best practice only”

---

## **5\. Top Issue Categories (Pattern Recognition)**

### **Section: Most Common Accessibility Issue Types Detected**

Limit to **top 5 categories only**.

**Each item shows:**

* Category name  
* Issue count  
* Severity band

#### **Example Categories**

* Missing image alternative text  
* Insufficient color contrast  
* Missing form input labels  
* Improper heading structure  
* Interactive elements not keyboard accessible

These categories help agencies scope work without us doing it for them.

---

## **6\. Detailed Issue Breakdown (Collapsible)**

### **Section: Detected Accessibility Issues (Summary)**

For each category:

**Fields shown:**

* Issue category name  
* Severity  
* Number of occurrences  
* Impact description (1 sentence, non-technical)

**Example:**

**Missing image alternative text**  
Severity: Serious  
Detected on: 12 elements  
*Images without text alternatives may not be accessible to screen reader users.*

❌ Do not include:

* CSS selectors  
* Line numbers  
* Code snippets

That belongs to agencies.

---

## **7\. Scope & Limitations (Trust Without Weakening)**

### **Section: Scan Scope & Limitations**

This protects us legally and increases credibility.

**Bullet points:**

* Automated scan of publicly accessible pages  
* Does not test all WCAG success criteria  
* Does not replace a manual accessibility audit  
* Results may vary depending on site structure

This signals professionalism, not weakness.

---

## **8\. Primary CTA Block (Monetization Anchor)**

### **Section: Next Steps**

This must feel helpful, not salesy.

**Headline:**  
**Need help addressing these accessibility issues?**

**Body copy:**

Most websites with similar accessibility risk levels require a developer or agency to implement fixes and reduce compliance exposure.

**Primary CTA Button:**

**Get help fixing these issues**

This button:

* Marks the lead as **warm**  
* Triggers CRM tagging  
* Is the handoff to agencies later

---

## **9\. Secondary CTA (Soft Conversion)**

Shown only if no email collected yet.

**Text:**

Want a copy of this report by email?

**Fields:**

* Email address  
* Optional consent checkbox

Button:

**Send report**

This captures emails without blocking the scan.

---

## **10\. Footer Legal & Branding**

**Footer text:**

Web Compliance Scanner provides automated accessibility scans for informational purposes only. Results are not legal advice and do not constitute certification or compliance guarantees.

---

## **11\. Lead Scoring Signals (Backend Only)**

Each report interaction should trigger signals:

| Action | Signal |
| ----- | ----- |
| Scan completed | Cold lead |
| Email requested | Warm lead |
| CTA clicked | Hot lead |
| Repeat scans | High intent |

This is what agencies actually pay for.

---

## **12\. What Agencies Receive (Derived From This Report)**

When we resell a lead, agencies get:

* Domain  
* Risk level  
* Issue category summary  
* Scan timestamp  
* Contact info (if available)

They do **not** need raw scan data.

---

## **13\. Versioning (Future-Proofing)**

Add internally:

* `report_version: v1`  
* `scanner_engine: pa11y`

This lets us evolve without breaking expectations.

---

## **Final Note (Important)**

This report structure is deliberately:

* Conservative  
* Professional  
* Risk-focused  
* Easy to build

It positions **web-compliance-scanner.com** as:

“The place where website owners first discover they may have a problem.”

That moment of realization is the asset we are monetizing.

Good. This is where the business actually becomes **sellable**. A clean lead taxonomy is what lets you charge consistently, defend pricing, and automate delivery without manual judgment calls.

Below is a **clear, enforceable lead tier taxonomy** designed specifically for **web-compliance-scanner.com** and your report structure.

This is written as an **internal operating spec** that also doubles as agency-facing justification.

---

# **Lead Tier Taxonomy**

**Web Compliance Scanner — v1**

---

## **1\. Core Design Principles**

1. **Behavior-based, not subjective**  
   * Lead tier is determined by actions taken, not your opinion.  
2. **Escalating intent**  
   * Each tier reflects a higher likelihood of purchase.  
3. **Resale-safe**  
   * Agencies understand *why* a lead is priced the way it is.  
4. **Automation-first**  
   * Every tier can be tagged and routed automatically.

---

## **2\. Tier Overview (High-Level)**

| Tier | Internal Name | Intent Level | Typical Buyer |
| ----- | ----- | ----- | ----- |
| Tier 1 | Discovery Lead | Low | High-volume agencies |
| Tier 2 | Engaged Lead | Medium | Generalist web agencies |
| Tier 3 | Action Lead | High | ADA specialists |
| Tier 4 | Exclusive Lead | Very High | Premium agencies |

You will **not** sell all tiers to all partners.

---

## **3\. Tier Definitions (Exact Criteria)**

### **🔹 Tier 1 — Discovery Lead**

**Definition:**  
A website owner has run an accessibility scan.

**Qualification Rules (ALL true):**

* Scan completed  
* Domain captured  
* No email OR email optional  
* No CTA interaction

**Signals:**

* Awareness of potential compliance issues  
* No explicit request for help

**Data Delivered to Agency:**

* Domain  
* Risk level  
* Issue category summary  
* Scan date

**Use Case for Agencies:**

* Cold-to-warm outreach  
* Portfolio building  
* Volume prospecting

**Pricing Guidance:**

* Low price  
* Bulk-only  
* Non-exclusive

---

### **🔹 Tier 2 — Engaged Lead**

**Definition:**  
A website owner has shown interest beyond the scan itself.

**Qualification Rules (ANY of the following):**

* Requested report via email  
* Scanned the site more than once  
* Spent meaningful time on report page (optional metric)

**Signals:**

* Concern about issues  
* Willingness to receive follow-up

**Data Delivered to Agency:**

* Domain  
* Email (if provided)  
* Risk level  
* Issue category summary  
* Engagement timestamp(s)

**Use Case for Agencies:**

* Follow-up conversations  
* Education-based sales  
* Mid-funnel nurturing

**Pricing Guidance:**

* 2–3× Tier 1  
* Can be shared with limited partners

---

### **🔹 Tier 3 — Action Lead**

**Definition:**  
A website owner has explicitly indicated interest in fixing issues.

**Qualification Rules (ALL true):**

* Scan completed  
* CTA “Get help fixing these issues” clicked

**Optional Enhancers:**

* High or Critical risk level  
* Multiple scans

**Signals:**

* Problem acknowledged  
* Open to solutions  
* Near-term intent

**Data Delivered to Agency:**

* Domain  
* Email (if available)  
* Risk level  
* Issue categories  
* CTA timestamp

**Use Case for Agencies:**

* Direct sales outreach  
* Proposal-driven conversations  
* High close rates

**Pricing Guidance:**

* High price  
* Limited distribution  
* Optional category exclusivity

---

### **🔹 Tier 4 — Exclusive Lead (Phase 2+)**

**Definition:**  
A website owner has explicitly requested to be contacted for remediation.

**Qualification Rules (ALL true):**

* Tier 3 criteria met  
* Contact form completed OR callback requested

**Signals:**

* Purchase intent  
* Timeline likely defined  
* Budget discussion possible

**Data Delivered to Agency:**

* Domain  
* Full contact details  
* Risk summary  
* Interaction history

**Use Case for Agencies:**

* Immediate closing  
* Premium remediation projects  
* Retainer opportunities

**Pricing Guidance:**

* Very high price  
* Exclusive to one agency  
* SLA-backed

We should **not** build this into MVP unless an agency demands it.

---

## **4\. Risk-Level Modifier (Pricing Multiplier)**

Each lead tier can be **weighted by risk level**.

| Risk Level | Modifier |
| ----- | ----- |
| Moderate | 1.0× |
| High | 1.25× |
| Critical | 1.5× |

This allows us to say:

“This is a Tier 3 lead with Critical accessibility risk.”

Agencies understand that immediately.

---

## **5\. Lead Tagging Schema (CRM-Ready)**

Use consistent tags.

**Example Tags:**

* `scan_completed`  
* `risk_high`  
* `email_captured`  
* `cta_clicked`  
* `tier_3_action_lead`

This works cleanly in:

* Attio  
* HubSpot  
* Clay  
* Airtable

---

## **6\. How You Explain This to Agencies (Simple Narrative)**

You do **not** show them the full taxonomy.

You say:

“We categorize leads based on what the site owner has already done — from simply running a scan to actively requesting help. The more engaged the action, the higher the intent.”

That’s it.

---

## **7\. Why This Model Is Defensible**

* Not scraped emails  
* Not cold lists  
* Not guessed intent  
* Real-time behavioral signals  
* Verified domains  
* Immediate relevance

This is exactly what agencies want but can’t easily build themselves.

---

## **8\. Implementation Order (So You Don’t Overbuild)**

**MVP must support:**

* Tier 1  
* Tier 2  
* Tier 3

**Defer:**

* Tier 4  
* Exclusivity logic  
* SLAs

---

## **9\. Final Recommendation**

Start selling:

* Tier 2 \+ Tier 3 leads  
* Bundle Tier 1 as free “top-of-funnel” value

This anchors pricing higher and reduces churn.

