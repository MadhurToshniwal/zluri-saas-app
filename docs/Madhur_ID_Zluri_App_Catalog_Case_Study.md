# Employee App Catalog Case Study

**Candidate:** Madhur <!-- Replace with full name -->  
**Applicant ID:** <!-- Replace with your ID -->  
**Role:** Product Management Intern, Zluri  
**Date:** September 27, 2025

---

## 1. Executive Summary

Employees inside SaaS-heavy enterprises struggle to understand which tools are officially available to them, how to obtain access, and whether a tool is already provisioned. The proposed **Employee App Catalog** transforms Zluri into a self-serve discovery destination that guides employees from intent (“I need a design tool”) to action (“I can use Figma today”) with contextual nudges, streamlined approvals, and ongoing insights for IT. The solution delivers:

- **Unified discovery** across employees’ entitled, recommended, and requestable applications.
- **Role-aware personalization** that surfaces the most relevant apps, guides, and usage tips per persona.
- **Transparent access workflows** combining automation with policy-aware approvals.
- **Closed-loop measurement** that tracks adoption, reduces redundant IT tickets, and optimizes SaaS spend.

The following pages summarize competitive findings, the feature specification, critical user flows, low-fidelity screen concepts, measurement plans, and go-to-market considerations.

---

## 2. Problem Context & Objectives

### 2.1 Current State Pain Points
- **Shadow IT proliferation:** Employees experiment with unvetted tools when official options are hidden or hard to obtain, increasing security risk and redundant spend.
- **Fragmented knowledge:** SaaS inventories live inside spreadsheets, wikis, or ITSM queues that employees rarely visit.
- **Manual approvals:** Repeated “Do I have Canva?” tickets drain IT time and delay employee productivity.
- **Lack of lifecycle transparency:** Employees who change roles or join new teams must rediscover what “good” looks like for their new toolkit.

### 2.2 Product Goals
1. **Awareness:** Make it effortless for employees to browse and understand their organization’s SaaS portfolio.
2. **Empowerment:** Enable frictionless self-service requests with built-in policy guardrails.
3. **Adoption:** Promote correct tool usage while reducing redundant licenses.
4. **Governance:** Provide IT with insights on catalog effectiveness, request load, and compliance posture.

### 2.3 Success Criteria
- Deliver a scalable, secure, and delightful employee experience accessible via web and mobile.
- Fit seamlessly into Zluri’s existing SaaS management workflows (provisioning, deprovisioning, insights).
- Provide measurable impact within 90 days of launch (see §6 for metrics).

---

## 3. Competitive Research & Analysis

### 3.1 Evaluation Framework
For each tool we studied:
- **Discovery Experience:** How users find and explore apps.
- **Information Architecture:** Details surfaced for each app and how they’re structured.
- **UI Patterns:** Navigation, search, filters, personalization.
- **Engagement Hooks:** Ratings, reviews, recommendations, usage signals.

### 3.2 Key Learnings by Platform

#### Microsoft AppSource[^1]
- **Discovery:** Enterprise-focused curation with category navigation, editor’s picks, and contextual collections (e.g., “Work smarter in Teams”). Search auto-suggests by app category and integrates with Microsoft 365 context.
- **Information Architecture:** Rich overview (description, screenshots, capabilities, pricing, licensing model, version history). Partner verification badges build trust.
- **UI Patterns:** Multi-pane layout with breadcrumbs; filters for product, industry, deployment region. Prominent “Get it now” CTA with tenant-aware sign-in.
- **Engagement:** Reviews, ratings, and “Works with” metadata drive confidence. Personalized recommendations for logged-in users are limited.
- **Strengths:** Robust metadata, compliance information, strong brand trust.
- **Gaps:** Less focus on internal approval workflows; emphasis on external SaaS purchase rather than internal entitlement.

#### Okta End-User Dashboard[^2]
- **Discovery:** Grid of assigned apps plus “Add Apps” directory. Search-as-you-type across SaaS inventory; lightweight categories.
- **Information Architecture:** Tiles show app icons, names, access method. Details page limited (SSO status, bookmark). Minimal contextual descriptions.
- **UI Patterns:** Web + mobile parity; strong security posture. Admin-configurable spotlight apps.
- **Engagement:** No ratings or social proof; relies on IT-curated recommendations.
- **Strengths:** Immediate access launch, tight identity integration, responsive design.
- **Gaps:** Sparse app storytelling, limited personalization, weak workflow transparency.

#### ServiceNow Service Portal & Service Catalog[^3]
- **Discovery:** Portal landing pages segmented by persona (HR, IT); catalog categories with promoted items. Guided search with natural language suggestions.
- **Information Architecture:** Detailed records with description, images, fulfillment time, approval path, knowledge base links, SLA.
- **UI Patterns:** Form-driven request flow with dynamic fields triggered by user context. Status tracker embedded post-submission.
- **Engagement:** Recommended items, featured banners. Some implementations include helpful articles and chat.
- **Strengths:** Workflow depth, robust governance, extensible platform.
- **Gaps:** Heavy, enterprise UI; discovery feels transactional vs. inspiring.

#### Apple App Store (Consumer Benchmark)[^4]
- **Discovery:** Editorial curation, personalized Today tab, category spotlights, story-driven app pages.
- **Information Architecture:** Immersive narratives, videos, ratings, charts, developer story. Strong emphasis on social proof and context of use.
- **UI Patterns:** Continuous scrolling, card-based storytelling, machine learning recommendations.
- **Engagement:** Ratings, reviews, “You Might Also Like,” developer responses, “In-App Events.”
- **Strengths:** Emotional storytelling, personalization, engagement loops.
- **Gaps:** Consumer-centric (no approval flows), but UX inspiration is valuable.

#### Freshservice Service Catalog[^5]
- **Discovery:** Tile and list views with categories and keyword search. Agents configure service bundles.
- **Information Architecture:** Descriptions, SLAs, cost, fulfillment time, attachments, FAQ. Supports multi-stage approvals.
- **UI Patterns:** Forms with conditional logic, request tracking timeline.
- **Engagement:** Option to add solutions/articles; lacks ratings or social proof.
- **Strengths:** ITSM alignment, automation templates, Slack integration.
- **Gaps:** Limited personalization, UI feels utilitarian.

### 3.3 Synthesis: Insights Driving Our Design
1. **Narrative Discovery Matters:** Consumer stores prove that storytelling (use cases, video, testimonials) increases conversion. Enterprise catalogs should borrow these engagement patterns.
2. **Workflow Transparency Reduces Tickets:** ServiceNow/Freshservice show the importance of previewing approval steps, SLAs, and access timelines to build trust.
3. **Identity + Context Power Personalization:** Okta’s identity layer can be amplified by usage analytics (from Zluri) to recommend relevant, license-available apps per role/tenure.
4. **Lightweight Mobile Touchpoints:** Quick actions (launch app, request access) must be discoverable in a mobile format, especially for frontline or hybrid employees.

[^1]: Microsoft AppSource. https://appsource.microsoft.com/en-us/home
[^2]: Okta End-User Dashboard. https://help.okta.com/eu/en-us/content/topics/end-user/end-user-home.htm
[^3]: ServiceNow Service Catalog. https://www.servicenow.com/products/service-catalog-management.html
[^4]: Apple App Store. https://www.apple.com/app-store/
[^5]: Freshservice Service Catalog. https://freshservice.com/service-catalog

---

## 4. Product Strategy & Principles

### 4.1 Vision Statement
> Empower every employee to discover, activate, and adopt the right SaaS tools at the right moment—securely, transparently, and with delight.

### 4.2 Guiding Principles
- **Personal Relevance:** Tailor catalog content based on role, department, location, tenure, and usage signals.
- **Trust Through Transparency:** Make policies, eligibility, and provisioning timelines visible before and after each request.
- **Frictionless Productivity:** Reduce clicks to launch assigned apps, request new ones, or learn how to use them.
- **Feedback Loops:** Capture employee sentiment and usage to continuously improve the catalog.

### 4.3 Target Personas
| Persona | Needs | Pain Points | Opportunities |
| --- | --- | --- | --- |
| **New Employee (Nina)** | Understand baseline toolkit, get started fast | Overwhelmed onboarding doc, uncertain approvals | Personalized onboarding bundle, step-by-step guides |
| **Existing Employee (Eli)** | Solve specific business tasks, compare tools | Unsure of approved alternatives, slow approvals | Intelligent search, “recommended for your task” suggestions |
| **Role Switcher (Ravi)** | Discover role-specific tools, remove redundant ones | Manual ticketing, uncertain policy requirements | Role-change playbooks, proactive recommendations, automated offboarding |
| **IT Program Manager (Priya)** | Govern catalog, track adoption, optimize spend | Lack of insight into employee discovery and satisfaction | Admin analytics, sentiment dashboards, automation rules |

---

## 5. Feature Specification & Design

### 5.1 Experience Architecture

```
Home (Personal Dashboard)
├── My Apps
│   ├── Quick Launch
│   ├── Recently Used
│   └── License Health Alerts
├── My Requests
│   ├── Pending Approvals (timeline view)
│   ├── Recently Approved
│   └── Actions Required (upload SOC-compliant justification, etc.)
└── Discover
    ├── Recommended for You
    ├── Role Start Packs (personalized bundles)
    └── Trending in Your Department
Catalog (Explore All)
├── Categories (Function, Department, Workflow)
├── Collections (Onboarding, Productivity, Security, AI)
├── Search & Filters (feature tags, compliance, integration)
└── App Detail Pages
    ├── Overview & Story
    ├── Feature Highlights & Videos
    ├── Access Eligibility & SLAs
    ├── Security & Compliance Badges
    ├── Integrations & Alternatives
    ├── Reviews & Tips (internal)
    └── Request/Launch CTA
```

### 5.2 Core Modules

#### 5.2.1 Catalog Discovery
- **Global Search** with semantic understanding (e.g., “design mockups” returns Figma, Miro).
- **Smart Filters:** Function, department, license availability, data residency, integration compatibility.
- **Collections & Bundles:** Curated sets tied to moments (e.g., “Starting in Marketing?”).
- **Role Onboarding Lane:** When HR flags a new hire, push a pre-approved bundle for day-one adoption.

#### 5.2.2 App Detail Pages
- **Narrative Overview:** Purpose, value proposition, short video, internal case studies.
- **Access Snapshot:** Current status (Assigned / Eligible / Request Access), provisioning path, estimated time, policy owner.
- **Compliance & Security:** SOC2, GDPR, PII classification, data retention notes sourced from Zluri’s security module.
- **Usage Insights:** “128 teammates use this weekly,” “Avg. time saved: 3h/week.”
- **Alternatives & Complements:** If access is limited, highlight similar tools and best practices.
- **Feedback Section:** Star sentiment and optional comments (internal-only).

#### 5.2.3 Request & Approval Flow
1. Employee clicks **Request Access**.
2. **Dynamic Form** auto-fills user profile, department, manager, cost center.
3. **Contextual Questions** based on policy (e.g., data sensitivity justification when requesting Snowflake).
4. **Preview of Approval Path**: “Your manager -> Data Security -> Finance (if license pool exhausted). ETA: 2 business days.”
5. **Post-Submission Tracker**: Live status, ability to add comments, upload requirements, or cancel.
6. **Automated Provisioning**: If app is eligible with spare licenses, Zluri triggers auto-approval.
7. **Feedback Prompt**: After access granted, ask “Was the process smooth?” to feed CSAT.

#### 5.2.4 Personal Dashboard
- **My Apps Carousel**: Launch buttons, shortcuts to training resources, usage badges.
- **Lifecycle Alerts:** Highlight licenses unused for 30 days with one-click relinquish.
- **Pending Requests Timeline:** Stage-based view, expected completion dates, contact details.
- **Suggested Actions:** “Complete Miro onboarding checklist,” “Explore Loom for async updates.”

#### 5.2.5 Mobile Companion
- Responsive web PWA with bottom navigation (Home, Discover, Requests, Profile).
- Push/email notifications for request status, new recommendations, offboarding prompts.

### 5.3 Unique Differentiators
- **Role Graph Engine:** Combines HRIS, identity, and usage data to personalize catalogs per role/tenure/project.
- **License Heatmap:** Surfaces under-utilized apps to employees with contextual prompts to adopt or relinquish.
- **Habits Coach:** Contextual micro-tutorials and Zluri AI tips embedded on app detail pages.
- **Team Playbooks:** Managers can create bundles (“Marketing Launch Kit”) and share with teams; analytics capture adoption and satisfaction.
- **Compliance Guardrails:** Automatic flagging if an app conflicts with regional data residency or security classification.

### 5.4 Low-Fidelity Screen Concepts
Low-fidelity wireframes (see `/prototype` assets) illustrate the following key screens:
1. **Personal Dashboard:** Quick Launch, Role-based recommendations, Pending requests.
2. **Catalog Explore:** Search + Filters, collections, category chips.
3. **App Detail:** Story-driven hero, access summary, request CTA, recommendations.
4. **Request Flow:** Multi-step form with approval preview and confirmation tracker.

(Refer to §5.6 for detailed descriptions and `/prototype/README.md` for instructions.)

### 5.5 User Scenarios

| Scenario | Journey Snapshot | Key Features |
| --- | --- | --- |
| **New Employee** | Receives welcome email → Opens dashboard → Guided tour of “Day-1 Essentials” bundle → Auto-provisioned apps available instantly → Completes onboarding checklist. | Role Onboarding lane, Auto-provision rules, Habit Coach tutorials. |
| **Existing User Seeking Tool** | Searches “create roadmap” → Sees Aha!, Productboard → Reads detail page with internal success story → Requests Productboard → Manager approves → Receives tips and Slack integration guide. | Semantic search, Internal case studies, Transparent approvals, Playbooks. |
| **Department Switch** | HR triggers role change → Dashboard updates recommended bundle → Highlights unused licenses from previous role → Offers one-click relinquish + request new apps → Approval workflow pre-populates new manager. | Role Graph engine, License health, Workflow automation. |

### 5.6 Journey Map Example: Requesting a New Application

| Stage | Employee Action | System Response | Moments That Matter |
| --- | --- | --- | --- |
| Discover | Searches for “data visualization” | Returns Tableau, Power BI, Looker with role relevance tag | Personalized ranking builds trust |
| Evaluate | Opens Tableau | Detail page shows internal marketing use case, compliance badges | “Teams in Marketing saved 12h/week” story inspires adoption |
| Request | Clicks Request → fills justification field | Form pre-fills cost center; shows approval ETA | Transparent workflow reduces anxiety |
| Approval | Manager approves via Slack prompt | Zluri auto-provisions license (spare available) | Instant gratification and positive sentiment |
| Adopt | Employee receives onboarding checklist | Habit Coach surfaces video training | Drives successful adoption |
| Feedback | After 7 days, survey prompt appears | Captures CSAT + improvement ideas | Builds feedback loop |

### 5.7 Information Architecture Specification
- **Entities:** App, Category, Collection, Bundle, Request, Approval Policy, Persona Profile, Usage Insight, Feedback.
- **Relationships:** Apps belong to multiple categories and bundles; requests map to policies; persona profile influences recommendation engine.
- **Metadata Schema:**
  - *App Core:* Name, icon, description, business owner, license type, pricing range.
  - *Security:* Compliance standards, data residency, risk score.
  - *Adoption Signals:* Active users, satisfaction score, time-to-value.
  - *Eligibility:* Department, role, location, prerequisites, auto-approval thresholds.

### 5.8 Technical & Integration Considerations
- **Data Sources:** Zluri inventory, HRIS (Workday/BambooHR), IAM (Okta/Azure AD), ITSM (ServiceNow), collaboration tools (Slack/MS Teams).
- **Integration Layer:** Use Zluri’s API hub to sync entitlement state and push provisioning workflows.
- **Recommendation Engine:** ML model leveraging role, peer usage, and license availability scored nightly; real-time adjustments for major events (role change, project assignment).
- **Security:** Enforce SSO, RBAC for admin features, audit trails for all requests, encryption at rest.
- **Scalability:** Micro-frontend approach for embedding catalog inside existing Zluri dashboard without major rewrite.

---

## 6. Success Metrics & Measurement Plan

| Metric | Calculation | Data Source(s) | Target (90 days) | Why It Matters |
| --- | --- | --- | --- | --- |
| **Catalog Reach Rate** | `(# unique employees viewing catalog monthly ÷ total active employees) × 100` | Web & mobile analytics (Snowplow), HRIS headcount | ≥ 45% | Validates awareness and discoverability |
| **Self-Service Request Share** | `(Requests initiated via catalog ÷ total app access requests) × 100` | Zluri request logs, ITSM tickets | ≥ 65% | Demonstrates shift away from manual tickets |
| **First-Response SLA Compliance** | `(Requests acknowledged within SLA ÷ total requests) × 100` | Workflow engine, SLA configs | ≥ 90% | Builds trust in process and reduces follow-ups |
| **Provisioning Cycle Time** | `Median hours from request submission to access granted` | Provisioning logs, IAM audit trails | ≤ 24 hours for auto-approvals; ≤ 72 hours overall | Tracks employee productivity impact |
| **Adoption Activation Rate** | `(Employees launching newly provisioned app ≥3 times within 14 days ÷ total newly provisioned users) × 100` | SSO logs, app telemetry connectors | ≥ 60% | Ensures granted licenses translate into usage |
| **License Reclamation Lift** | `% increase in voluntary license relinquishment MoM` | Zluri usage analytics, license counts | +30% | Reduces waste and improves SaaS ROI |
| **Employee Satisfaction (CSAT)** | `Average rating from post-fulfillment survey (1-5)` | In-product survey responses | ≥ 4.2/5 | Captures qualitative experience |

**Analytics Infrastructure:**
- Instrument catalog front-end with event tracking (page views, search queries, filter interactions, CTA clicks).
- Monitor workflow performance via Zluri’s automation logs.
- Connect feedback surveys to BI dashboards for IT leadership.
- Segment metrics by persona/department to identify adoption gaps.

---

## 7. Validation & Feedback Loops
- **Closed Beta:** Launch with two departments, collect qualitative interviews, measure baseline metrics, iterate on personalization rules.
- **In-Product Surveys:** Trigger micro-surveys after key moments (search, request, access granted) to capture friction points.
- **Shadow IT Monitoring:** Compare pre/post catalog launch incidents flagged by Zluri to quantify risk reduction.
- **A/B Testing:** Experiment with recommendation modules (e.g., role-based vs. popularity) to optimize discovery.
- **Admin Advisory Council:** Monthly sync with IT program managers to review catalog health, upcoming app launches, policy updates.

---

## 8. Rollout Strategy
1. **Phase 0 – Foundations (Weeks 0-4):**
   - Inventory completeness audit, metadata enrichment, data quality checklist.
   - Integrate HRIS and IAM attributes required for personalization.
   - Define approval policies and automation rules.
2. **Phase 1 – Pilot (Weeks 5-8):**
   - Enable catalog for Marketing & Engineering cohorts.
   - Collect qualitative feedback, refine UI, adjust bundles.
   - Train IT support on dashboard metrics and admin tooling.
3. **Phase 2 – Organization-wide Launch (Weeks 9-12):**
   - Company-wide communications (email, town hall decks, Slack campaign).
   - Launch mobile access, push notifications, and quick-links in intranet.
4. **Phase 3 – Optimization (Post Launch):**
   - Iterate on recommendation models, expand integrations (Teams bot reminders).
   - Introduce gamified champion program (recognize departments with high adoption).

---

## 9. Risks & Mitigations
| Risk | Impact | Mitigation |
| --- | --- | --- |
| Incomplete metadata for apps | Poor discovery relevance | Implement metadata governance workflow; auto-fetch from vendor feeds |
| Change resistance from IT | Slower adoption | Involve IT early, highlight automation benefits, provide admin analytics |
| Privacy concerns around usage data | Employee distrust | Communicate clearly about data usage, allow opt-out where required, align with compliance |
| Over-personalization misses edge cases | Users feel excluded | Always provide "Browse All" fallback, let users adjust preferences |
| Mobile performance issues | Frustrated frontline workers | Optimize PWA assets, offer offline checklist summaries |

---

## 10. Appendices

### 10.1 Prototype Overview
Low-fidelity prototypes are included in `/prototype`:
- `01-dashboard.png` – Personal dashboard with quick-launch, recommendations, and lifecycle alerts.
- `02-catalog.png` – Explore view including semantic search, filters, and curated collections.
- `03-app-detail.png` – Story-driven detail page with compliance badges and alternatives.
- `04-request-flow.png` – Multi-step request process with approval visibility.

> *Note:* If image exports are unavailable, refer to `/prototype/wireframes.md` for annotated layouts. These can be recreated in Figma or Pitch during presentation.

### 10.2 Communication Plan Artifacts
- Slack announcement template
- Town hall slide outlines
- Manager enablement one-pager

### 10.3 Future Enhancements
- AI assistant for conversational discovery (“Which design tools can I access?”).
- SaaS ROI scoring integrated into recommendations.
- Voice-enabled catalog for frontline devices.
- Integration with procurement for price benchmarking.

---

## 11. Next Steps for Submission
1. Update candidate name and ID placeholders at the top of this document.
2. Export the markdown to PDF (6-8 pages) using a markdown-to-PDF tool or Google Docs.
3. Assemble appendices (prototype screenshots, communication templates) as referenced.
4. Package final submission as `[Your_Name]_[Your_ID]_Zluri_App_Catalog_Case_Study.pdf`.

---

**Thank you for reviewing this case study. I look forward to discussing how this feature can elevate Zluri’s employee experience and SaaS governance.**
