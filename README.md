# CareOps Group Operations Console

A portable React + TypeScript + Vite front-end prototype for a multi-branch dental and eyecare operations group.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Included workspaces
- Home overview
- Goals overview and action-points log
- Patient follow-up
- Patient feedback
- Treatment plan tracker
- Claims
- Risk register and heat map
- Waste management
- Staff performance
- Patient experience
- Marketing calendar

## Demo access
The sign-in screen is a front-end demonstration. Choose Leadership, Branch manager, Department lead, or Staff. No real credentials are required.

## Important prototype limitations
- All records, names, amounts, dates, and performance figures are fictional placeholders.
- Sign-in and role selection are simulated. This is not production authentication.
- Branch and reporting-period selectors demonstrate the shared shell; a production backend must apply true branch and date filters to every query.
- Data is held in front-end constants/state. No database persistence, audit log, API, or secure patient record storage is configured.
- Before live clinical use, implement authentication, least-privilege authorization, branch-level data isolation, audit logging, encryption, backups, and applicable Kenyan privacy and health-data safeguards.
- Confirm KPI definitions, targets, reporting calendars, and role permissions with the client.

## Project structure
```text
careops-operations-console/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    └── main.tsx
```
