# Zluri Employee App Catalog 🚀

[![Deploy to GitHub Pages](https://github.com/MadhurToshniwal/zluri-saas-app/actions/workflows/deploy.yml/badge.svg)](https://github.com/MadhurToshniwal/zluri-saas-app/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Available-brightgreen)](https://madhurtoshniwal.github.io/zluri-saas-app)
[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

An interactive Employee App Catalog for Zluri - empowering employees to discover, request, and adopt the right SaaS tools with personalized recommendations, transparent approval workflows, and intelligent license management.

## 🌟 Features

### Core Functionality
- **🔍 Smart Discovery**: Semantic search with role-based recommendations
- **👤 Persona-Driven UX**: Tailored experience for new hires, existing employees, role switchers, and managers  
- **📋 Request Management**: Transparent multi-step approval workflow with real-time status tracking
- **🎯 Focus Mode**: Visual emphasis on assigned and recommended apps
- **📊 License Health**: Proactive nudges for unused licenses and optimization opportunities

### Unique Differentiators
- **Role Graph Engine**: Combines HRIS, identity, and usage data for personalization
- **License Heatmap**: Surfaces under-utilized apps with contextual adoption prompts
- **Team Playbooks**: Curated app bundles for faster onboarding and consistent toolkits
- **Compliance Guardrails**: Automatic policy validation and data residency checks

## 🚀 Live Demo

**[View Live Demo →](https://madhurtoshniwal.github.io/zluri-saas-app)**

The demo includes multiple personas to explore:
- **Nina Patel** - New Hire in Marketing
- **Eli Rao** - Existing Product Manager  
- **Ravi Desai** - Role Switcher (Sales → Customer Success)
- **Priya Shah** - Team Manager

## 🛠️ Tech Stack

- **Frontend**: Pure HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Architecture**: Static single-page application
- **Styling**: Custom CSS Grid & Flexbox responsive design
- **Deployment**: GitHub Pages with automated CI/CD

## 📁 Project Structure

```
├── app/                    # Main application
│   ├── index.html         # Entry point
│   ├── styles.css         # UI styling & responsive design  
│   └── main.js            # Application logic & data
├── docs/                  # Case study documentation
│   └── Madhur_ID_Zluri_App_Catalog_Case_Study.md
├── prototype/             # Design wireframes & guidance
│   ├── README.md
│   └── wireframes.md
├── .github/workflows/     # CI/CD automation
└── package.json          # Project configuration
```

## 🏃‍♂️ Quick Start

### Option 1: Direct Browser Access
```bash
# Clone the repository
git clone https://github.com/MadhurToshniwal/zluri-saas-app.git
cd zluri-saas-app

# Open directly in browser
open app/index.html
# OR on Windows
start app/index.html
```

### Option 2: Local Development Server
```bash
# Using Python (recommended)
cd app
python -m http.server 8080
# Visit: http://localhost:8080

# OR using Node.js
npm install -g serve
npm run serve
# Visit: http://localhost:8080

# OR using npm scripts
npm install
npm start
```

## 📋 Case Study Components

This repository contains a complete Product Management case study for Zluri's Product Intern role:

### 1. Research & Analysis (`/docs`)
- Competitive analysis of 5+ enterprise app catalog solutions
- Key insights driving product strategy and design decisions
- Cited sources and UX pattern analysis

### 2. Interactive Demo (`/app`) 
- Fully functional employee catalog prototype
- Multi-persona experience simulation
- Request workflow with approval transparency
- License health monitoring and optimization

### 3. Design Documentation (`/prototype`)
- Low-fidelity wireframes with annotations
- User journey mapping and flow documentation
- Design system guidelines and component specifications

## 🎯 Key User Scenarios

1. **New Employee Discovery**: Guided onboarding with role-specific app bundles
2. **Existing User Search**: Task-driven discovery with semantic search and alternatives
3. **Role Transition**: Automated license cleanup with new role recommendations
4. **Manager Oversight**: Team playbook creation and adoption analytics

## 📊 Success Metrics

- **Catalog Reach Rate**: 45% of employees browsing monthly
- **Self-Service Adoption**: 65% of requests via catalog vs. tickets
- **Provisioning Speed**: <24h for auto-approvals, <72h overall
- **License Optimization**: 30% increase in voluntary relinquishment
- **Employee Satisfaction**: 4.2/5 CSAT on request experience

## 🚀 Deployment

### Automatic Deployment (GitHub Actions)
Every push to `main` automatically deploys to GitHub Pages via CI/CD workflow.

### Manual Deployment
```bash
# Install GitHub Pages CLI
npm install -g gh-pages

# Deploy to GitHub Pages
npm run deploy
```

## 📝 Contributing

This is a case study project, but improvements are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Madhur Toshniwal**
- Email: madhurtoshniwal03@gmail.com
- GitHub: [@MadhurToshniwal](https://github.com/MadhurToshniwal)
- Portfolio: [View Case Study](docs/Madhur_ID_Zluri_App_Catalog_Case_Study.md)

## 🙏 Acknowledgments

- **Zluri Team** - For the inspiring case study challenge
- **Enterprise SaaS Community** - For insights on employee app discovery patterns
- **Open Source Contributors** - For tools and inspiration

---

⭐ **Star this repo if it helped you understand product management in the SaaS space!**
