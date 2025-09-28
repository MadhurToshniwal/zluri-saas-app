const apps = [
  {
    id: "figma",
    name: "Figma",
    emoji: "🎨",
    tagline: "Collaborative interface design",
    description:
      "Design together in real time, ship faster with Dev Mode handoffs, and keep your brand consistent across every project.",
    departments: ["Marketing", "Product", "Design"],
    functions: ["Design", "Collaboration"],
    categories: ["Design", "Collaboration", "Onboarding"],
    keywords: ["design", "mockups", "figma", "prototyping", "ui"],
    compliance: ["SOC 2", "ISO 27001"],
    integrations: ["Slack", "Jira", "Notion"],
    story:
      "Marketing squads cut launch cycles by 30% after adopting Figma's shared libraries and async reviews.",
    adoption: {
      activeUsers: 128,
      satisfaction: 4.6,
      ttv: "3 days",
      lastWin: "Brand refresh shipped in half the time"
    },
    approvals: {
      base: ["Manager", "Design Ops"],
      eta: "Instant for Marketing & Design, 2 business days otherwise",
      autoApproval: true,
      licensePool: "12 seats open"
    },
    personaStatus: {
      newHire: { status: "assigned", recommended: true, quickLaunch: true },
      existing: { status: "eligible", recommended: true },
      roleSwitch: { status: "request", recommended: false },
      manager: { status: "assigned", recommended: true }
    },
    licenseHealth: {
      roleSwitch: {
        message: "Still holding a design seat from your previous role.",
        action: "Relinquish seat",
        impact: "Return license to Design Ops"
      }
    },
    complements: ["Notion", "Loom"],
    alternatives: ["Sketch", "Adobe XD"],
    links: {
      launch: "https://www.figma.com/",
      docs: "https://help.figma.com/",
      video: "https://www.loom.com/share/figma-walkthrough"
    }
  },
  {
    id: "productboard",
    name: "Productboard",
    emoji: "🧭",
    tagline: "Prioritize roadmaps with customer insight",
    description:
      "Centralize product feedback, score initiatives against business drivers, and align launches across teams.",
    departments: ["Product", "Marketing", "Customer Success"],
    functions: ["Roadmapping", "Product"],
    categories: ["Product", "Strategy"],
    keywords: ["roadmap", "prioritization", "productboard", "feedback"],
    compliance: ["SOC 2"],
    integrations: ["Slack", "Jira", "Salesforce"],
    story: "Product marketing credits Productboard for 20% faster launch coordination.",
    adoption: {
      activeUsers: 64,
      satisfaction: 4.4,
      ttv: "7 days",
      lastWin: "Improved roadmap transparency in Q2 planning"
    },
    approvals: {
      base: ["Manager", "Product Ops", "Finance (if pool empty)"] ,
      eta: "2 business days",
      autoApproval: false,
      licensePool: "4 seats left"
    },
    personaStatus: {
      newHire: { status: "eligible", recommended: true },
      existing: { status: "assigned", quickLaunch: true },
      roleSwitch: { status: "request", recommended: true },
      manager: { status: "eligible", recommended: true }
    },
    licenseHealth: {
      newHire: {
        message: "Haven't activated your Productboard seat yet.",
        action: "Launch now",
        impact: "Kick-off growth roadmap onboarding"
      }
    },
    complements: ["Figma", "Asana"],
    alternatives: ["Aha!", "Monday.com"],
    links: {
      launch: "https://www.productboard.com/",
      docs: "https://support.productboard.com/hc/en-us",
      video: "https://www.loom.com/share/productboard-overview"
    }
  },
  {
    id: "loom",
    name: "Loom",
    emoji: "📹",
    tagline: "Async video updates for faster alignment",
    description:
      "Record walk-throughs, capture feedback on demand, and reduce meeting load with async storytelling.",
    departments: ["Marketing", "Product", "Customer Success"],
    functions: ["Communication", "Enablement"],
    categories: ["Communication", "Enablement", "AI"],
    keywords: ["video", "async", "loom", "communication"],
    compliance: ["SOC 2"],
    integrations: ["Slack", "Notion", "Gmail"],
    story: "Marketing trims 6 hours of meetings weekly by using Loom for campaign updates.",
    adoption: {
      activeUsers: 182,
      satisfaction: 4.7,
      ttv: "1 day",
      lastWin: "CSR onboarding moved fully async"
    },
    approvals: {
      base: ["Manager"],
      eta: "Instant",
      autoApproval: true,
      licensePool: "Unlimited"
    },
    personaStatus: {
      newHire: { status: "assigned", recommended: true, quickLaunch: true },
      existing: { status: "eligible", recommended: true },
      roleSwitch: { status: "eligible", recommended: true },
      manager: { status: "assigned", recommended: true }
    },
    complements: ["Notion", "Slack"],
    alternatives: ["Vidyard", "Vimeo"],
    links: {
      launch: "https://www.loom.com/",
      docs: "https://support.loom.com/",
      video: "https://www.loom.com/share/how-loom-helps"
    }
  },
  {
    id: "canva",
    name: "Canva",
    emoji: "🖼️",
    tagline: "On-brand creative, no designer required",
    description:
      "Access approved templates, create campaign assets, and collaborate on visuals that stay on brand.",
    departments: ["Marketing", "Sales"],
    functions: ["Design", "Brand"],
    categories: ["Design", "Brand"],
    keywords: ["design", "graphics", "templates", "social"],
    compliance: ["SOC 2"],
    integrations: ["Slack", "HubSpot"],
    story: "Sales decks approvals dropped by 60% thanks to Canva's locked templates.",
    adoption: {
      activeUsers: 98,
      satisfaction: 4.5,
      ttv: "2 days",
      lastWin: "Global campaign shipped with unified assets"
    },
    approvals: {
      base: ["Manager", "Brand Studio"],
      eta: "1 business day",
      autoApproval: false,
      licensePool: "8 seats left"
    },
    personaStatus: {
      newHire: { status: "eligible", recommended: true },
      existing: { status: "eligible", recommended: false },
      roleSwitch: { status: "request", recommended: false },
      manager: { status: "eligible", recommended: true }
    },
    licenseHealth: {
      existing: {
        message: "License unused for 30 days.",
        action: "Relinquish seat",
        impact: "Return $24/month to budget"
      }
    },
    complements: ["Figma", "Loom"],
    alternatives: ["Adobe Express"],
    links: {
      launch: "https://www.canva.com/",
      docs: "https://www.canva.com/help/"
    }
  },
  {
    id: "miro",
    name: "Miro",
    emoji: "🧠",
    tagline: "Collaborative whiteboards for ideation",
    description:
      "Co-create product ideas, run workshops, and align stakeholders with interactive canvases.",
    departments: ["Product", "Design", "Customer Success"],
    functions: ["Collaboration", "Workshop"],
    categories: ["Collaboration", "Facilitation"],
    keywords: ["whiteboard", "workshop", "brainstorm"],
    compliance: ["SOC 2", "GDPR"],
    integrations: ["Zoom", "Slack", "Jira"],
    story: "Quarterly planning workshops moved remote without losing engagement.",
    adoption: {
      activeUsers: 152,
      satisfaction: 4.3,
      ttv: "3 days",
      lastWin: "Design sprints compressed to 3 days"
    },
    approvals: {
      base: ["Manager", "IT Security"],
      eta: "Instant if security training complete",
      autoApproval: true,
      licensePool: "16 seats open"
    },
    personaStatus: {
      newHire: { status: "eligible", recommended: false },
      existing: { status: "assigned", quickLaunch: true, recommended: true },
      roleSwitch: { status: "eligible", recommended: true },
      manager: { status: "eligible", recommended: true }
    },
    complements: ["Loom", "Slack"],
    alternatives: ["FigJam"],
    links: {
      launch: "https://miro.com/",
      docs: "https://help.miro.com/"
    }
  },
  {
    id: "slack",
    name: "Slack",
    emoji: "💬",
    tagline: "Async + live collaboration hub",
    description:
      "Move faster with channels, integrations, and automated workflows that connect every team.",
    departments: ["All"],
    functions: ["Communication"],
    categories: ["Communication", "Core"],
    keywords: ["chat", "communication", "slack"],
    compliance: ["SOC 2", "ISO 27001"],
    integrations: ["Salesforce", "Notion", "Zendesk"],
    story: "Critical incident response MTTR dropped by 45% using dedicated channels.",
    adoption: {
      activeUsers: 220,
      satisfaction: 4.8,
      ttv: "Instant",
      lastWin: "Automation saved 150 support hours"
    },
    approvals: {
      base: ["Auto-provisioned"],
      eta: "Instant",
      autoApproval: true,
      licensePool: "Enterprise grid"
    },
    personaStatus: {
      newHire: { status: "assigned", quickLaunch: true, recommended: true },
      existing: { status: "assigned", quickLaunch: true, recommended: true },
      roleSwitch: { status: "assigned", quickLaunch: true },
      manager: { status: "assigned", quickLaunch: true }
    },
    complements: ["Loom", "Zendesk"],
    alternatives: ["Microsoft Teams"],
    links: {
      launch: "https://slack.com/",
      docs: "https://slack.com/help"
    }
  },
  {
    id: "asana",
    name: "Asana",
    emoji: "✅",
    tagline: "Work orchestration for cross-functional teams",
    description:
      "Plan projects, manage dependencies, and monitor outcomes with clarity across squads.",
    departments: ["Marketing", "Product", "Operations"],
    functions: ["Project Management"],
    categories: ["Operations", "Productivity"],
    keywords: ["tasks", "projects", "planning"],
    compliance: ["SOC 2"],
    integrations: ["Slack", "Gmail", "Zapier"],
    story: "Campaign execution velocity improved by 18%.",
    adoption: {
      activeUsers: 140,
      satisfaction: 4.2,
      ttv: "5 days",
      lastWin: "Global launch checklist automation"
    },
    approvals: {
      base: ["Manager", "PMO"],
      eta: "Instant if role-mapped",
      autoApproval: true,
      licensePool: "10 seats open"
    },
    personaStatus: {
      newHire: { status: "assigned", quickLaunch: true },
      existing: { status: "eligible", recommended: true },
      roleSwitch: { status: "eligible", recommended: true },
      manager: { status: "assigned", quickLaunch: true }
    },
    complements: ["Productboard", "Slack"],
    alternatives: ["Jira", "Monday.com"],
    links: {
      launch: "https://app.asana.com/",
      docs: "https://asana.com/guide"
    }
  },
  {
    id: "tableau",
    name: "Tableau",
    emoji: "📊",
    tagline: "Interactive analytics and dashboards",
    description:
      "Self-serve analytics with governed data sources for smarter decisions.",
    departments: ["Marketing", "Finance", "Operations"],
    functions: ["Analytics"],
    categories: ["Analytics", "BI"],
    keywords: ["analytics", "dashboards", "visualization"],
    compliance: ["SOC 2", "GDPR"],
    integrations: ["Snowflake", "Slack"],
    story: "Campaign ROI reporting automated with Tableau + Snowflake.",
    adoption: {
      activeUsers: 52,
      satisfaction: 4.1,
      ttv: "10 days",
      lastWin: "Finance weekly metrics automated"
    },
    approvals: {
      base: ["Manager", "Data Governance", "Finance"],
      eta: "3 business days",
      autoApproval: false,
      licensePool: "Waitlist",
      prerequisites: ["Security 101", "Data Stewardship"]
    },
    personaStatus: {
      newHire: { status: "request", recommended: false },
      existing: { status: "eligible", recommended: true },
      roleSwitch: { status: "request", recommended: true },
      manager: { status: "eligible", recommended: true }
    },
    licenseHealth: {
      existing: {
        message: "You’ve only launched Tableau once this month.",
        action: "Schedule analytics coaching",
        impact: "Boost adoption for campaign insights"
      }
    },
    complements: ["Snowflake", "Loom"],
    alternatives: ["Looker", "Power BI"],
    links: {
      launch: "https://tableau.com/",
      docs: "https://help.tableau.com/"
    }
  },
  {
    id: "gong",
    name: "Gong",
    emoji: "🔊",
    tagline: "Revenue intelligence for customer conversations",
    description:
      "Capture calls, surface insights, and coach teams with AI-powered feedback.",
    departments: ["Sales", "Customer Success"],
    functions: ["Revenue", "Enablement"],
    categories: ["AI", "Revenue"],
    keywords: ["calls", "analysis", "revenue", "sales"],
    compliance: ["SOC 2"],
    integrations: ["Salesforce", "Slack"],
    story: "Pipeline forecasting accuracy improved by 15% with Gong scorecards.",
    adoption: {
      activeUsers: 86,
      satisfaction: 4.5,
      ttv: "6 days",
      lastWin: "CS team reduced churn by 12%"
    },
    approvals: {
      base: ["Manager", "Revenue Ops"],
      eta: "2 business days",
      autoApproval: false,
      licensePool: "Limited",
      prerequisites: ["Call recording consent"]
    },
    personaStatus: {
      newHire: { status: "request", recommended: false },
      existing: { status: "eligible", recommended: false },
      roleSwitch: { status: "eligible", recommended: true },
      manager: { status: "assigned", quickLaunch: true, recommended: true }
    },
    licenseHealth: {
      roleSwitch: {
        message: "Great fit for your new Customer Success role.",
        action: "Request access",
        impact: "Unlock AI-driven call coaching"
      }
    },
    complements: ["Salesforce", "Loom"],
    alternatives: ["Chorus"],
    links: {
      launch: "https://app.gong.io/",
      docs: "https://help.gong.io/"
    }
  },
  {
    id: "notion",
    name: "Notion",
    emoji: "📚",
    tagline: "Knowledge wiki and project hub",
    description:
      "Document decisions, ship briefs, and align teams with a flexible knowledge HQ.",
    departments: ["All"],
    functions: ["Knowledge", "Documentation"],
    categories: ["Enablement", "Core"],
    keywords: ["wiki", "docs", "knowledge"],
    compliance: ["SOC 2", "GDPR"],
    integrations: ["Slack", "FigJam", "Google Drive"],
    story: "Onboarding ramp time dropped by 25% thanks to Notion playbooks.",
    adoption: {
      activeUsers: 210,
      satisfaction: 4.7,
      ttv: "2 days",
      lastWin: "Company wiki consolidated in 3 weeks"
    },
    approvals: {
      base: ["Auto-provisioned"],
      eta: "Instant",
      autoApproval: true,
      licensePool: "Enterprise"
    },
    personaStatus: {
      newHire: { status: "assigned", recommended: true, quickLaunch: true },
      existing: { status: "assigned", quickLaunch: true },
      roleSwitch: { status: "assigned", quickLaunch: true },
      manager: { status: "assigned", quickLaunch: true }
    },
    complements: ["Loom", "Slack"],
    alternatives: ["Confluence"],
    links: {
      launch: "https://www.notion.so/",
      docs: "https://www.notion.so/help"
    }
  }
];

const personaProfiles = {
  newHire: {
    name: "Nina Patel",
    role: "Marketing Associate",
    suggestions: ["Day-1 essentials", "Design toolkit", "Storytelling"],
    nudges: [
      {
        title: "Complete Loom onboarding playlist",
        meta: "Due tomorrow · 3 videos",
        action: "Watch now",
        link: "https://www.loom.com/"
      },
      {
        title: "Join #marketing-new-hires in Slack",
        meta: "Connect with your onboarding cohort",
        action: "Open channel",
        link: "https://slack.com/"
      },
      {
        title: "Review Productboard quickstart",
        meta: "Marketing prioritization framework",
        action: "View playbook",
        link: "https://productboard.com/"
      }
    ],
    requests: [
      {
        id: "req-pb",
        appId: "productboard",
        title: "Productboard access",
        status: "waiting",
        stage: "Awaiting manager approval",
        eta: "EOD today",
        submitted: "Sep 26"
      }
    ],
    playbooks: [
      {
        id: "pb-marketing",
        title: "Marketing Launch Kit",
        goal: "Plan and activate campaigns in week 1",
        outcomes: ["Unified messaging", "Faster creative approvals"],
        appIds: ["figma", "canva", "productboard", "loom", "asana"],
        owner: "Marketing Ops"
      },
      {
        id: "pb-insights",
        title: "Insights Explorer",
        goal: "Understand audience signals",
        outcomes: ["Self-serve dashboards", "Customer story library"],
        appIds: ["notion", "tableau", "loom"],
        owner: "Growth Analytics"
      }
    ]
  },
  existing: {
    name: "Eli Rao",
    role: "Product Manager",
    suggestions: ["Roadmap", "Analytics", "AI copilots"],
    nudges: [
      {
        title: "Weekly roadmap sync tips",
        meta: "Use Loom + Asana automation",
        action: "See automation",
        link: "https://asana.com/"
      },
      {
        title: "Adopt Tableau workflows",
        meta: "Schedule analytics coaching",
        action: "Book session",
        link: "https://cal.com/"
      }
    ],
    requests: [
      {
        id: "req-tableau",
        appId: "tableau",
        title: "Tableau Creator license",
        status: "waiting",
        stage: "Security review",
        eta: "Sep 29",
        submitted: "Sep 24"
      }
    ],
    playbooks: [
      {
        id: "pb-roadmap",
        title: "Product Discovery Sprint",
        goal: "Validate feature ideas in 7 days",
        outcomes: ["Prioritized backlog", "Customer insight hub"],
        appIds: ["productboard", "miro", "notion", "loom"],
        owner: "Product Ops"
      },
      {
        id: "pb-outcomes",
        title: "Outcome-aligned Planning",
        goal: "Connect OKRs to delivery",
        outcomes: ["Improved focus", "Stakeholder visibility"],
        appIds: ["asana", "miro", "slack"],
        owner: "Strategy Guild"
      }
    ]
  },
  roleSwitch: {
    name: "Ravi Desai",
    role: "Customer Success Manager (ex-Sales)",
    suggestions: ["Customer intel", "Renewals", "Enablement"],
    nudges: [
      {
        title: "Release Outreach license",
        meta: "No longer mapped to Sales",
        action: "Relinquish now",
        link: "#"
      },
      {
        title: "Request Gong AI coaching",
        meta: "Improve renewal conversations",
        action: "Open request",
        link: "#"
      }
    ],
    requests: [
      {
        id: "req-gong",
        appId: "gong",
        title: "Gong seat",
        status: "waiting",
        stage: "Revenue Ops approval",
        eta: "Tomorrow",
        submitted: "Sep 25"
      }
    ],
    playbooks: [
      {
        id: "pb-cs",
        title: "Customer Success Starter Pack",
        goal: "Ramp in 14 days",
        outcomes: ["Renewal insights", "Customer storytelling"],
        appIds: ["gong", "loom", "notion", "asana"],
        owner: "Customer Success Ops"
      },
      {
        id: "pb-exit",
        title: "Sales Offboarding Checklist",
        goal: "Return unused licenses",
        outcomes: ["License hygiene", "Security compliance"],
        appIds: ["figma", "canva", "outreach"],
        owner: "ITAM"
      }
    ]
  },
  manager: {
    name: "Priya Shah",
    role: "Marketing Manager",
    suggestions: ["Team analytics", "Adoption health", "Automation"],
    nudges: [
      {
        title: "Create Marketing Q4 playbook",
        meta: "Bundle apps + best practices",
        action: "Draft playbook",
        link: "#"
      },
      {
        title: "Review underused licenses",
        meta: "2 seats inactive",
        action: "View dashboard",
        link: "#"
      }
    ],
    requests: [
      {
        id: "req-lottie",
        appId: "canva",
        title: "Canva Pro seat for intern",
        status: "completed",
        stage: "Provisioned",
        eta: "Delivered Sep 26",
        submitted: "Sep 23"
      }
    ],
    playbooks: [
      {
        id: "pb-manager",
        title: "Team Enablement Hub",
        goal: "Curate best-in-class toolkits",
        outcomes: ["Higher adoption", "Reduced duplicate requests"],
        appIds: ["figma", "canva", "loom", "productboard", "miro"],
        owner: "Marketing Ops"
      }
    ]
  }
};

const collections = [
  {
    id: "launch",
    title: "Role Start Packs",
    icon: "🚀",
    summary: "Curated bundles for new joiners across teams.",
    personas: ["newHire", "roleSwitch", "manager"],
    appIds: ["figma", "notion", "loom", "asana"],
    cta: "Open playbook"
  },
  {
    id: "ai",
    title: "AI Assistants",
    icon: "🤖",
    summary: "Boost productivity with AI copilots approved for your org.",
    personas: ["existing", "manager", "roleSwitch"],
    appIds: ["gong", "loom"],
    cta: "Explore AI stack"
  },
  {
    id: "insights",
    title: "Insights & Analytics",
    icon: "📈",
    summary: "Trusted analytics apps with governed data sources.",
    personas: ["existing", "manager"],
    appIds: ["tableau", "productboard", "notion"],
    cta: "View dashboards"
  },
  {
    id: "collab",
    title: "Async Collaboration",
    icon: "🧩",
    summary: "Work across time zones with shared canvases and docs.",
    personas: ["all"],
    appIds: ["miro", "loom", "notion", "slack"],
    cta: "See how teams work async"
  }
];

const state = {
  persona: "newHire",
  search: "",
  statusFilter: "all",
  departmentFilter: "all",
  functionFilter: "all",
  favorites: new Set(),
  focusMode: false,
  pendingRequests: {},
  cachedFilters: false
};

const dom = {
  personaSelect: document.querySelector("#personaSelect"),
  openPlaybook: document.querySelector("#openPlaybook"),
  personaName: document.querySelector("#personaName"),
  personaRole: document.querySelector("#personaRole"),
  personaFocusIntro: document.querySelector("#personaFocusIntro"),
  personaFocusList: document.querySelector("#personaFocusList"),
  searchInput: document.querySelector("#searchInput"),
  clearSearch: document.querySelector("#clearSearch"),
  suggestions: document.querySelector("#smartSuggestions"),
  licenseHealth: document.querySelector("#licenseHealth"),
  quickLaunch: document.querySelector("#quickLaunch"),
  recommendedList: document.querySelector("#recommendedList"),
  requestsTimeline: document.querySelector("#requestsTimeline"),
  nudgesList: document.querySelector("#nudgesList"),
  statusFilter: document.querySelector("#statusFilter"),
  departmentFilter: document.querySelector("#departmentFilter"),
  functionFilter: document.querySelector("#functionFilter"),
  collections: document.querySelector("#collections"),
  catalogGrid: document.querySelector("#catalogGrid"),
  toggleFocusMode: document.querySelector("#toggleFocusMode"),
  detailDialog: document.querySelector("#detailDialog"),
  detailContent: document.querySelector("#detailContent"),
  closeDetail: document.querySelector("#closeDetail"),
  requestDialog: document.querySelector("#requestDialog"),
  requestContent: document.querySelector("#requestContent"),
  closeRequest: document.querySelector("#closeRequest"),
  playbookDialog: document.querySelector("#playbookDialog"),
  playbookContent: document.querySelector("#playbookContent"),
  closePlaybook: document.querySelector("#closePlaybook"),
  playbookGrid: document.querySelector("#playbookGrid"),
  appCardTemplate: document.querySelector("#appCardTemplate")
};

function init() {
  state.persona = dom.personaSelect.value;
  seedPersonaState(state.persona);
  bindEvents();
  populateFilterOptions();
  renderAll();
}

function seedPersonaState(persona) {
  if (!state.pendingRequests[persona]) {
    state.pendingRequests[persona] = personaProfiles[persona].requests.map((item) => ({ ...item }));
  }
}

function bindEvents() {
  dom.personaSelect.addEventListener("change", () => {
    state.persona = dom.personaSelect.value;
    seedPersonaState(state.persona);
    renderAll();
  });

  dom.openPlaybook.addEventListener("click", () => {
    openPlaybook();
  });

  dom.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderCatalog();
  });

  dom.clearSearch.addEventListener("click", () => {
    state.search = "";
    dom.searchInput.value = "";
    renderCatalog();
  });

  dom.statusFilter.addEventListener("change", (event) => {
    state.statusFilter = event.target.value;
    renderCatalog();
  });

  dom.departmentFilter.addEventListener("change", (event) => {
    state.departmentFilter = event.target.value;
    renderCatalog();
  });

  dom.functionFilter.addEventListener("change", (event) => {
    state.functionFilter = event.target.value;
    renderCatalog();
  });

  dom.toggleFocusMode.addEventListener("click", () => {
    state.focusMode = !state.focusMode;
    document.body.classList.toggle("focus-mode", state.focusMode);
    dom.toggleFocusMode.textContent = state.focusMode ? "Exit focus" : "Focus mode";
    renderCatalog();
  });

  dom.closeDetail.addEventListener("click", closeDetail);
  dom.closeRequest.addEventListener("click", closeRequest);
  dom.closePlaybook.addEventListener("click", closePlaybook);

  [dom.detailDialog, dom.requestDialog, dom.playbookDialog].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog === dom.detailDialog && closeDetail();
        dialog === dom.requestDialog && closeRequest();
        dialog === dom.playbookDialog && closePlaybook();
      }
    });
  });
}

function populateFilterOptions() {
  if (state.cachedFilters) return;
  const departments = new Set();
  const functions = new Set();
  apps.forEach((app) => {
    app.departments.forEach((dept) => departments.add(dept));
    app.functions.forEach((func) => functions.add(func));
  });

  appendOptions(dom.departmentFilter, Array.from(departments));
  appendOptions(dom.functionFilter, Array.from(functions));
  state.cachedFilters = true;
}

function appendOptions(selectEl, values) {
  values
    .sort()
    .forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      selectEl.appendChild(option);
    });
}

function renderAll() {
  renderPersonaSummary();
  renderSuggestions();
  renderLicenseHealth();
  renderQuickLaunch();
  renderRecommended();
  renderRequests();
  renderNudges();
  renderCollections();
  renderCatalog();
  renderPlaybooks();
}

function renderPersonaSummary() {
  const persona = personaProfiles[state.persona];
  if (dom.personaName) {
    dom.personaName.textContent = persona.name;
  }
  if (dom.personaRole) {
    dom.personaRole.textContent = persona.role;
  }

  if (dom.personaFocusIntro) {
    const hasSuggestions = Array.isArray(persona.suggestions) && persona.suggestions.length > 0;
    dom.personaFocusIntro.textContent = hasSuggestions
      ? "We’ll tailor recommendations to the goals you care about most."
      : "Explore the catalog to unlock personalized focus areas.";
  }

  if (dom.personaFocusList) {
    dom.personaFocusList.innerHTML = "";
    const hasSuggestions = Array.isArray(persona.suggestions) && persona.suggestions.length > 0;
    if (hasSuggestions) {
      persona.suggestions.slice(0, 4).forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        dom.personaFocusList.appendChild(li);
      });
    } else {
      const li = document.createElement("li");
      li.textContent = "Keep browsing apps to surface smart guidance.";
      dom.personaFocusList.appendChild(li);
    }
  }
}

function renderSuggestions() {
  const persona = personaProfiles[state.persona];
  dom.suggestions.innerHTML = "";
  if (!persona.suggestions || persona.suggestions.length === 0) {
    const empty = document.createElement("span");
    empty.className = "meta";
    empty.textContent = "We’ll surface popular searches once you explore.";
    dom.suggestions.appendChild(empty);
    return;
  }

  persona.suggestions.forEach((suggestion) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.textContent = suggestion;
    chip.addEventListener("click", () => {
      state.search = suggestion;
      dom.searchInput.value = suggestion;
      renderCatalog();
    });
    dom.suggestions.appendChild(chip);
  });
}

function renderLicenseHealth() {
  const persona = state.persona;
  const relevant = apps
    .map((app) => ({ app, entry: app.licenseHealth?.[persona] }))
    .filter((item) => Boolean(item.entry));

  const container = dom.licenseHealth;
  container.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = "License health";
  container.appendChild(heading);

  if (relevant.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "All clear. No action needed right now.";
    container.appendChild(empty);
    return;
  }

  const intro = document.createElement("p");
  intro.className = "meta";
  intro.textContent = "Tidy up the items below to keep spend lean.";
  container.appendChild(intro);

  const list = document.createElement("ul");
  relevant.forEach(({ app, entry }) => {
    const item = document.createElement("li");
    const info = document.createElement("div");
    info.innerHTML = `<strong>${app.name}</strong><span class="meta">${entry.message} · ${entry.impact}</span>`;
    item.appendChild(info);

    const action = document.createElement("button");
    action.className = "ghost small";
    action.textContent = entry.action;
    action.addEventListener("click", () => {
      simulateAction(`${entry.action} for ${app.name}`);
    });
    item.appendChild(action);
    list.appendChild(item);
  });
  container.appendChild(list);
}

function renderQuickLaunch() {
  dom.quickLaunch.innerHTML = "";
  const personaApps = apps.filter((app) => getPersonaStatus(app).status === "assigned" && getPersonaStatus(app).quickLaunch);
  if (personaApps.length === 0) {
    const info = document.createElement("span");
    info.className = "empty-state";
    info.textContent = "No pinned apps yet. Mark favorites to stage them here.";
    dom.quickLaunch.appendChild(info);
    return;
  }

  personaApps.slice(0, 8).forEach((app) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span class="emoji">${app.emoji}</span>${app.name}`;
    button.addEventListener("click", () => launchApp(app));
    dom.quickLaunch.appendChild(button);
  });
}

function renderRecommended() {
  dom.recommendedList.innerHTML = "";
  const recommendedApps = apps.filter((app) => getPersonaStatus(app).recommended);

  if (recommendedApps.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "We’re learning your preferences. Check back soon.";
    dom.recommendedList.appendChild(empty);
    return;
  }

  recommendedApps.slice(0, 4).forEach((app) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${app.name}</strong><span class="meta">${app.tagline}</span>`;
    const actions = document.createElement("div");
    actions.className = "cta-group";

    const primary = document.createElement("button");
    primary.className = "small";
    const status = getPersonaStatus(app).status;
    primary.textContent = status === "assigned" ? "Launch" : status === "eligible" ? "Request access" : "Request access";
    primary.addEventListener("click", () => {
      status === "assigned" ? launchApp(app) : openRequestFlow(app);
    });

    const secondary = document.createElement("button");
    secondary.className = "ghost small";
    secondary.textContent = "View details";
    secondary.addEventListener("click", () => openDetail(app));

    actions.appendChild(primary);
    actions.appendChild(secondary);
    li.appendChild(actions);
    dom.recommendedList.appendChild(li);
  });
}

function renderRequests() {
  dom.requestsTimeline.innerHTML = "";
  const requests = state.pendingRequests[state.persona] || [];

  if (requests.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No open requests. Explore the catalog to add more.";
    dom.requestsTimeline.appendChild(empty);
    return;
  }

  const list = document.createElement("div");
  list.className = "timeline";

  requests.forEach((request) => {
    const app = apps.find((a) => a.id === request.appId) || { name: request.title };
    const item = document.createElement("div");
    item.className = "timeline-item";
    item.dataset.status = request.status;
    item.innerHTML = `
      <div>
        <strong>${app.name}</strong>
        <div class="meta">${request.stage} • ETA ${request.eta}</div>
        <div class="meta">Requested ${request.submitted}</div>
      </div>
    `;

    if (request.status !== "completed") {
      const cancel = document.createElement("button");
      cancel.className = "ghost small";
      cancel.textContent = "Update";
      cancel.addEventListener("click", () => openRequestFlow(app, request));
      item.appendChild(cancel);
    }
    list.appendChild(item);
  });
  dom.requestsTimeline.appendChild(list);
}

function renderNudges() {
  dom.nudgesList.innerHTML = "";
  const { nudges } = personaProfiles[state.persona];
  if (!nudges || nudges.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No insights yet.";
    dom.nudgesList.appendChild(empty);
    return;
  }

  nudges.forEach((nudge) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${nudge.title}</strong><span class="meta">${nudge.meta}</span>`;
    const btn = document.createElement("button");
    btn.className = "ghost small";
    btn.textContent = nudge.action;
    btn.addEventListener("click", () => simulateAction(`${nudge.action}: ${nudge.title}`));
    li.appendChild(btn);
    dom.nudgesList.appendChild(li);
  });
}

function renderCollections() {
  dom.collections.innerHTML = "";
  const persona = state.persona;
  collections
    .filter((collection) => collection.personas.includes("all") || collection.personas.includes(persona))
    .forEach((collection) => {
      const card = document.createElement("div");
      card.className = "collection-card";
      const header = document.createElement("header");
      const title = document.createElement("div");
      title.innerHTML = `<strong>${collection.icon} ${collection.title}</strong>`;
      header.appendChild(title);
      const button = document.createElement("button");
      button.className = "ghost small";
      button.textContent = collection.cta;
      button.addEventListener("click", () => {
        openPlaybook(collection);
      });
      header.appendChild(button);
      card.appendChild(header);

      const summary = document.createElement("p");
      summary.textContent = collection.summary;
      summary.className = "meta";
      card.appendChild(summary);

      const list = document.createElement("ul");
      collection.appIds
        .map((id) => apps.find((app) => app.id === id))
        .filter(Boolean)
        .forEach((app) => {
          const li = document.createElement("li");
          const status = getPersonaStatus(app).status;
          const label =
            status === "assigned"
              ? "Launch ready"
              : status === "eligible"
              ? "Eligible today"
              : "Requires request";
          li.innerHTML = `<strong>${app.name}</strong> · ${label}`;
          list.appendChild(li);
        });
      card.appendChild(list);
      dom.collections.appendChild(card);
    });
}

function renderCatalog() {
  dom.catalogGrid.innerHTML = "";
  const filteredApps = apps.filter(filterAppByState);

  if (filteredApps.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No apps match your filters yet. Clear filters or explore collections.";
    dom.catalogGrid.appendChild(empty);
    return;
  }

  filteredApps
    .sort((a, b) => scoreApp(b) - scoreApp(a))
    .forEach((app) => {
      const card = dom.appCardTemplate.content.firstElementChild.cloneNode(true);
      const badge = card.querySelector(".badge");
      const { status } = getPersonaStatus(app);
      badge.dataset.status = status;
      badge.textContent = status === "assigned" ? "Assigned" : status === "eligible" ? "Eligible" : "Request";

      card.querySelector(".app-card-title").textContent = `${app.emoji} ${app.name}`;
      card.querySelector(".app-card-tagline").textContent = app.tagline;

      const chips = card.querySelector(".chip-group");
      chips.innerHTML = "";
      const tags = [...app.functions, ...app.categories.slice(0, 1), ...app.compliance.slice(0, 1)];
      tags.forEach((tag) => {
        const li = document.createElement("li");
        li.textContent = tag;
        chips.appendChild(li);
      });

      card.querySelector(".sla").textContent = `SLA: ${app.approvals.eta}`;

      const ctaGroup = card.querySelector(".cta-group");
      ctaGroup.innerHTML = "";

      const primary = document.createElement("button");
      primary.className = "small";
      if (status === "assigned") {
        primary.textContent = "Launch";
        primary.addEventListener("click", () => launchApp(app));
      } else {
        primary.textContent = status === "eligible" ? "Request access" : "Request access";
        primary.addEventListener("click", () => openRequestFlow(app));
      }

      const secondary = document.createElement("button");
      secondary.className = "ghost small";
      secondary.textContent = "View";
      secondary.addEventListener("click", () => openDetail(app));

      ctaGroup.appendChild(primary);
      ctaGroup.appendChild(secondary);

      const favButton = card.querySelector("[data-action='favorite']");
      favButton.textContent = state.favorites.has(app.id) ? "★" : "☆";
      favButton.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleFavorite(app.id, favButton);
      });

      card.dataset.recommended = getPersonaStatus(app).recommended ? "true" : "false";
      card.dataset.status = status;
      card.addEventListener("click", (event) => {
        if (event.target.closest("button")) return;
        openDetail(app);
      });

      dom.catalogGrid.appendChild(card);
    });
}

function renderPlaybooks() {
  const persona = personaProfiles[state.persona];
  dom.playbookGrid.innerHTML = "";
  persona.playbooks.forEach((playbook) => {
    const appsInPlaybook = playbook.appIds
      .map((id) => apps.find((app) => app.id === id))
      .filter(Boolean);
    const card = document.createElement("div");
    card.className = "playbook-card";
    card.innerHTML = `
      <h3>${playbook.title}</h3>
      <p class="meta">Goal: ${playbook.goal}</p>
      <p class="meta">Owner: ${playbook.owner}</p>
    `;

    const outcomes = document.createElement("ul");
    outcomes.innerHTML = playbook.outcomes.map((outcome) => `<li>✔️ ${outcome}</li>`).join("");
    card.appendChild(outcomes);

    const appsList = document.createElement("ul");
    appsList.innerHTML = appsInPlaybook
      .map((app) => `<li><strong>${app.name}</strong> – ${app.tagline}</li>`)
      .join("");
    card.appendChild(appsList);

    const cta = document.createElement("button");
    cta.className = "small";
    cta.textContent = "Apply bundle";
    cta.addEventListener("click", () => {
      state.search = playbook.title;
      dom.searchInput.value = playbook.title;
      renderCatalog();
    });
    card.appendChild(cta);
    dom.playbookGrid.appendChild(card);
  });
}

function openDetail(app) {
  const status = getPersonaStatus(app).status;
  const detailHtml = `
    <div class="detail-hero">
      <div>
        <span class="badge" data-status="${status}">${capitalize(status)}</span>
        <h2 id="detailTitle">${app.emoji} ${app.name}</h2>
        <p>${app.description}</p>
      </div>
      <div class="detail-meta">
        <span>${app.compliance.join(" • ")}</span>
        <span>${app.adoption.activeUsers} teammates active</span>
        <span>CSAT ${app.adoption.satisfaction.toFixed(1)}/5</span>
        <span>Time-to-value ${app.adoption.ttv}</span>
      </div>
      <div class="cta-group">
        ${status === "assigned" ? `<button class="small" id="detailLaunch">Launch app</button>` : `<button class="small" id="detailRequest">Request access</button>`}
        <button class="ghost small" id="detailDocs">View knowledge base</button>
        <button class="ghost small" id="detailVideo">Watch 60s tour</button>
      </div>
    </div>
    <div class="detail-grid">
      <div class="detail-card">
        <h3>How teams use it</h3>
        <p>${app.story}</p>
        <ul>
          ${app.integrations.map((integration) => `<li>Integrates with ${integration}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-card">
        <h3>Access & compliance</h3>
        <ul>
          <li>Status: ${capitalize(status)}</li>
          <li>Approval path: ${app.approvals.base.join(" → ")}</li>
          <li>Provisioning ETA: ${app.approvals.eta}</li>
          <li>License pool: ${app.approvals.licensePool}</li>
          ${app.approvals.prerequisites ? `<li>Prerequisites: ${app.approvals.prerequisites.join(", ")}</li>` : ""}
        </ul>
      </div>
      <div class="detail-card">
        <h3>Related</h3>
        <p>Complements: ${app.complements.join(", ")}</p>
        <p>Alternatives: ${app.alternatives.join(", ")}</p>
      </div>
    </div>
  `;
  dom.detailContent.innerHTML = detailHtml;
  dom.detailDialog.dataset.open = "true";

  const launchButton = dom.detailContent.querySelector("#detailLaunch");
  const requestButton = dom.detailContent.querySelector("#detailRequest");
  const docsButton = dom.detailContent.querySelector("#detailDocs");
  const videoButton = dom.detailContent.querySelector("#detailVideo");

  if (launchButton) launchButton.addEventListener("click", () => launchApp(app));
  if (requestButton) requestButton.addEventListener("click", () => openRequestFlow(app));
  docsButton.addEventListener("click", () => simulateAction(`Opening knowledge base for ${app.name}`));
  videoButton.addEventListener("click", () => simulateAction(`Playing 60s tour for ${app.name}`));
}

function closeDetail() {
  dom.detailDialog.dataset.open = "false";
}

function openRequestFlow(app, existingRequest) {
  const persona = personaProfiles[state.persona];
  const defaultProject = persona.role.includes("Marketing") ? "Mercury product launch" : "Customer experience";

  const formId = `request-${app.id}`;
  const status = getPersonaStatus(app).status;
  const initialJustification = existingRequest ? existingRequest.title : `${persona.role}: Need ${app.name} for ${defaultProject}`;

  dom.requestContent.innerHTML = `
    <h2 id="requestTitle">${existingRequest ? "Update request" : "Request access"} · ${app.name}</h2>
    <div class="request-stepper">
      <section class="request-step">
        <h3>1. Context</h3>
        <label>
          Business justification
          <textarea id="${formId}-reason" required>${initialJustification}</textarea>
        </label>
        <label>
          Project or initiative
          <input id="${formId}-project" value="${defaultProject}" />
        </label>
        <label>
          Expected usage
          <select id="${formId}-usage">
            <option value="daily" selected>Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </label>
      </section>
      <section class="request-step">
        <h3>2. Policy preview</h3>
        <p>${app.approvals.base.join(" → ")} • ETA ${app.approvals.eta}</p>
        <p>${app.approvals.autoApproval ? "Auto-approval available when license pool has capacity." : "Manual approval required."}</p>
        ${app.approvals.prerequisites ? `<p>Prerequisites: ${app.approvals.prerequisites.join(", ")}</p>` : ""}
      </section>
      <section class="request-step">
        <h3>3. Confirm & submit</h3>
        <div class="request-footer">
          <span class="meta">Submitting as ${persona.name} (${persona.role})</span>
          <div class="cta-group">
            <button class="ghost small" id="${formId}-cancel">Cancel</button>
            <button class="small" id="${formId}-submit">${existingRequest ? "Save changes" : status === "eligible" ? "Submit request" : "Send for approval"}</button>
          </div>
        </div>
      </section>
    </div>
  `;

  dom.requestDialog.dataset.open = "true";

  const cancel = document.querySelector(`#${formId}-cancel`);
  const submit = document.querySelector(`#${formId}-submit`);

  cancel.addEventListener("click", () => {
    closeRequest();
  });

  submit.addEventListener("click", () => {
    const reason = document.querySelector(`#${formId}-reason`).value.trim();
    if (!reason) {
      alert("Please add a justification to proceed.");
      return;
    }
    saveRequest(app, { reason, existingRequest });
    closeRequest();
  });
}

function closeRequest() {
  dom.requestDialog.dataset.open = "false";
}

function openPlaybook(collection) {
  dom.playbookDialog.dataset.open = "true";
  if (!collection) return;
  const persona = personaProfiles[state.persona];
  const matchingPlaybook = persona.playbooks.find((playbook) => playbook.title.includes(collection.title.split(" ")[0])) || persona.playbooks[0];
  if (matchingPlaybook) {
    state.search = matchingPlaybook.title;
    dom.searchInput.value = matchingPlaybook.title;
    renderCatalog();
  }
}

function closePlaybook() {
  dom.playbookDialog.dataset.open = "false";
}

function filterAppByState(app) {
  const personaStatus = getPersonaStatus(app);
  if (!personaStatus) return false;

  if (state.focusMode && !personaStatus.recommended && personaStatus.status !== "assigned") {
    return false;
  }

  if (state.statusFilter !== "all" && personaStatus.status !== state.statusFilter) {
    return false;
  }

  if (state.departmentFilter !== "all" && !app.departments.includes(state.departmentFilter)) {
    return false;
  }

  if (state.functionFilter !== "all" && !app.functions.includes(state.functionFilter)) {
    return false;
  }

  if (!state.search) return true;
  const query = state.search.toLowerCase();
  const haystack = [
    app.name,
    app.tagline,
    app.description,
    ...app.categories,
    ...app.functions,
    ...app.keywords
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function scoreApp(app) {
  const statusScore = { assigned: 4, eligible: 3, request: 1 }[getPersonaStatus(app).status] || 0;
  const recommendedScore = getPersonaStatus(app).recommended ? 4 : 0;
  const searchBoost = state.search && app.name.toLowerCase().includes(state.search.toLowerCase()) ? 3 : 0;
  return statusScore + recommendedScore + searchBoost + app.adoption.satisfaction;
}

function toggleFavorite(appId, button) {
  if (state.favorites.has(appId)) {
    state.favorites.delete(appId);
    button.textContent = "☆";
  } else {
    state.favorites.add(appId);
    button.textContent = "★";
  }
}

function launchApp(app) {
  simulateAction(`Launching ${app.name}`);
  window.open(app.links.launch, "_blank", "noopener");
}

function saveRequest(app, { reason, existingRequest }) {
  const personaRequests = state.pendingRequests[state.persona] || [];
  if (existingRequest) {
    existingRequest.stage = "Manager notified";
    existingRequest.status = "waiting";
    existingRequest.eta = "Within 24h";
    existingRequest.submitted = formatShortDate(new Date());
  } else {
    personaRequests.push({
      id: `req-${app.id}-${Date.now()}`,
      appId: app.id,
      title: `${app.name} access`,
      stage: "Submitted",
      status: "waiting",
      eta: "Within 24h",
      submitted: formatShortDate(new Date())
    });
  }
  state.pendingRequests[state.persona] = personaRequests;
  renderRequests();
  renderCatalog();
  renderQuickLaunch();
  simulateAction(`${existingRequest ? "Updated" : "Submitted"} request for ${app.name}`);
}

function simulateAction(message) {
  console.log(message);
  showToast(message);
}

function getPersonaStatus(app) {
  return app.personaStatus[state.persona] || { status: "request" };
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatShortDate(date) {
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function showToast(message) {
  let container = document.querySelector("#toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.dataset.show = "true";
  });

  const duration = 3200;
  setTimeout(() => {
    toast.dataset.show = "false";
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

document.addEventListener("DOMContentLoaded", init);
