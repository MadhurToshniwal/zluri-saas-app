# Low-Fidelity Wireframes (Annotated)

These textual wireframes capture key layout decisions. Use them as blueprints for high-fidelity designs.

---

## 1. Personal Dashboard

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Header: "Welcome back, Nina"        [Search bar......................]   │
├──────────────────────────────────────────────────────────────────────────┤
│ Quick Launch                                                             │
│ [Figma ▷]  [Slack ▷]  [Notion ▷]  [HubSpot ▷]                             │
├─────────────────────┬──────────────────────────────┬─────────────────────┤
│ Recommended for You │ License Health               │ My Requests         │
│ - Productboard (New │ - 2 dormant apps detected    │ Pending (2)         │
│   marketing pack)   │ - Relinquish Canva? [CTA]    │  • Productboard –   │
│ - Loom (async tips) │                              │    Awaiting manager │
│ - Gong (popular in  │                              │  • Tableau – Policy │
│   your pod)         │                              │    review in 1 day  │
├─────────────────────┴─────────────┬────────────────┴─────────────────────┤
│ Learning Center                    │ Announcements                       │
│ - Watch: "How to run async"        │ - "New AI Toolkit bundle live"     │
│ - Checklist: "Design onboarding"   │ - "Security training due"          │
└────────────────────────────────────┴──────────────────────────────────────┘
```

**Notes:**
- Global search persists on every page.
- Quick Launch uses app icons for immediate access.
- Recommendation module blends role relevance and popularity signals.
- License Health nudges employees to right-size their stack.

---

## 2. Catalog Explore Page

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home › Catalog         [Search: "design"] (🔍)               │
├──────────────────────────────────────────────────────────────────────────┤
│ Filter Chips: [Role ▼] [Department ▼] [Function ▼] [License status ▼]    │
│ Sort: Relevance ▼                                                       │
├──────────────────────────┬──────────────────────────┬─────────────────────┤
│ Collection: "New in       │ Collection: "Role Start  │ Collection: "Trending │
│ Marketing"               │ Packs"                   │ in India"            │
│ [Productboard card]      │ [Sales Essentials bundle │ [Loom]               │
│ [Loom card]              │  card]                   │ [Asana]              │
│ [Canva card]             │ [Design Starter pack]    │ [Miro]               │
├──────────────────────────┴──────────────────────────┴─────────────────────┤
│ App Cards Grid                                                           │
│ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐  │
│ │ Icon          │ │ Icon          │ │ Icon          │ │ Icon          │  │
│ │ Figma         │ │ Productboard  │ │ Canva         │ │ Miro          │  │
│ │ "Design       │ │ "Prioritize   │ │ "Brand assets │ │ "Collaborative │  │
│ │ collaboratively"│ roadmaps"   │ │ in one place" │ │ whiteboard"    │  │
│ │ Status: Assigned│ Status: Eligible │ Status: Request │ Status: Request │ │
│ │ SLA: Instant   │ SLA: 2 days    │ SLA: 1 day      │ SLA: Instant    │  │
│ │ Launch ▷       │ Request ▷      │ Request ▷       │ Request ▷       │  │
│ └───────────────┘ └───────────────┘ └───────────────┘ └───────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

**Notes:**
- Collections highlight curated narratives to aid exploration.
- Status badges (Assigned, Eligible, Request) set expectations.
- Each card shows SLA preview, business owner tooltip, and quick actions.

---

## 3. App Detail Page

```
┌──────────────────────────────────────────────────────────────────────────┐
│ [Hero banner image]                                                     │
│ Figma – "Collaborative interface design"                               │
│ "Design together in real time. Ship faster with Dev Mode."             │
│ [Launch ▷] [Request access] [Add to compare]                            │
├────────────────────────┬──────────────────────────────┬──────────────────┤
│ Overview               │ Access & Compliance          │ Adoption Insights │
│ - Key benefits list    │ - Status: Assigned           │ - 128 teammates   │
│ - 60s explainer video  │ - Policy owner: Design Ops   │   active weekly   │
│ - Internal case study  │ - SLA: Instant               │ - Avg TTV: 3 days │
│   (Marketing)          │ - Compliance: SOC2, ISO27001 │ - Tips: "Join     │
│ - Integrates with:     │ - Data residency: US/EU      │   Design Guild"   │
│   Slack, Jira, Notion  │ - Prerequisites: Complete    │                  │
│                        │   Security 101 course        │                  │
├────────────────────────┴───────────────┬────────────────┴──────────────────┤
│ Related Apps                           │ Feedback & Resources              │
│ - Miro (collab whiteboard)             │ ⭐⭐⭐⭐☆ (4.4 from 68 ratings)      │
│ - Zeplin (handoff)                     │ "Loved the Dev Mode walkthrough" │
│ - Canva (Brand toolkit)                │ • Getting started guide (PDF)     │
│                                        │ • Loom: "Figma basics"           │
└────────────────────────────────────────┴───────────────────────────────────┘
```

**Notes:**
- Dual CTA logic: Launch for assigned users, Request for others.
- Compliance panel reassures security stakeholders.
- Adoption insights leverage Zluri usage data and internal testimonials.

---

## 4. Request Flow

```
Step 1: Context
┌──────────────────────────────────────────────────────────────┐
│ Requesting: Productboard                                      │
│ Why do you need this tool? [Text area.......................] │
│ Project / Initiative: [Dropdown ▼]                            │
│ Expected usage: [Daily ▼]                                     │
└──────────────────────────────────────────────────────────────┘

Step 2: Policy Review
┌──────────────────────────────────────────────────────────────┐
│ Approval path (ETA: 2 business days)                          │
│ 1. Manager (Auto) – via Slack                                 │
│ 2. Product Ops – Final confirmation                           │
│ Attach supporting doc? [Upload]                              │
└──────────────────────────────────────────────────────────────┘

Step 3: Confirm & Submit
┌──────────────────────────────────────────────────────────────┐
│ Request summary                                               │
│ • Cost center: MKT-NA                                         │
│ • License availability: 12 seats free                         │
│ • Provisioning: Auto on approval                              │
│ [Submit request]                                              │
└──────────────────────────────────────────────────────────────┘

Post-Submission Tracker
┌──────────────────────────────────────────────────────────────┐
│ Status timeline                                               │
│ ● Submitted (now)                                             │
│ ○ Manager approved (waiting)                                 │
│ ○ Product Ops review (pending)                               │
│ Need help? Contact Product Ops Slack channel                  │
└──────────────────────────────────────────────────────────────┘
```

**Notes:**
- Each step communicates policy expectations to reduce anxiety.
- Slack integration ensures quick approvals.
- Tracker encourages transparency and reduces “status check” tickets.

---

## 5. Mobile Navigation (PWA)

```
┌──────────────────────────────────┐
│ Header: "Discover"              │
│ [Search icon]                   │
├──────────────────────────────────┤
│ Carousel: Recommended for you   │
│ [Loom card] [Canva card]        │
├──────────────────────────────────┤
│ Popular shortcuts               │
│ - Role starter packs            │
│ - New launches                  │
├──────────────────────────────────┤
│ Bottom Nav: Home | Discover | Requests | Profile │
└──────────────────────────────────┘
```

**Notes:**
- Simplified layout maintains parity with desktop while honoring mobile ergonomics.
- Bottom navigation ensures persistent access to core flows.

---

## Usage Tips
- Duplicate these flows into a collaborative whiteboard to co-design with stakeholders.
- Layer on brand colors, iconography, and microcopy during high-fidelity design.
- Validate with users through quick usability sessions before development.
