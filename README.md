<a id="readme-top"></a>

<div align="center">

<a href="https://br-trial.vercel.app"><img src="docs/readme/hero.svg" width="100%" alt="BR Global v2: Animated rebuild of the BR Global Google Ads agency site"></a>

<a href="https://br-trial.vercel.app"><img src="https://img.shields.io/badge/Live_demo-22c55e?style=for-the-badge&logo=vercel&logoColor=white" alt="Live demo"></a>&nbsp;<img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React">&nbsp;<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">&nbsp;<img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">

The second version of the **[BR Global](https://github.com/syedtaj7/BRGlobal)** site, rebuilt as a full-stack app with page transitions, animated sections and a working contact form.

[**Features**](#-features) · [**How it works**](#-how-it-works) · [**Quick start**](#-quick-start)

</div>

<img src="docs/readme/divider.svg" width="100%" alt="">

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🏠 Five pages
Home, About, Services, Testimonials and Contact.

</td>
<td width="50%" valign="top">

### 🎞️ Motion
Page transitions and scroll-triggered sections with Framer Motion.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 💳 Pricing cards
Service plans side by side.

</td>
<td width="50%" valign="top">

### ✉️ Contact form
Messages are stored and emailed to the team with Nodemailer.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🗄️ Database
Drizzle ORM on Neon serverless Postgres.

</td>
<td width="50%" valign="top">

### ☁️ Deploy anywhere
Netlify Functions config included.

</td>
</tr>
</table>

<img src="docs/readme/divider.svg" width="100%" alt="">

## 🧭 How it works

```mermaid
flowchart LR
  V[Visitor]:::a --> C[React client]:::b
  C -->|contact form| S[Express server]:::a
  S --> DB[(Postgres · Drizzle)]:::b
  S --> M[Email to ADMIN_EMAIL]:::b
  classDef a fill:#22c55e22,stroke:#22c55e
  classDef b fill:#3b82f622,stroke:#3b82f6
```

<img src="docs/readme/divider.svg" width="100%" alt="">

## 🚀 Quick start

```bash
git clone https://github.com/syedtaj7/brglobal-v2
cd brglobal-v2
npm install
npm run dev
```

<details>
<summary><b>🔐 Environment variables</b></summary>

<br>

| Variable | What it's for |
|---|---|
| `DATABASE_URL` | Postgres connection string (Neon) |
| `EMAIL_USER / EMAIL_PASSWORD` | mailbox that sends lead emails |
| `ADMIN_EMAIL` | where new leads are sent |
| `PORT` | server port |

</details>

<details>
<summary><b>📁 Project structure</b></summary>

<br>

```text
client/             # React app (pages and components)
netlify/            # serverless function wrapper
server/             # Express API
drizzle.config.ts
netlify.toml
package.json
shared/             # shared schema
tailwind.config.ts
tsconfig.json
vite.config.ts
```

</details>

<details>
<summary><b>🧱 Tech stack</b></summary>

<br>

<p align="center">
<img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/shadcn/ui-18181B?style=for-the-badge&logo=shadcnui&logoColor=white" alt="shadcn/ui">
<img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/Drizzle-C5F74F?style=for-the-badge&logo=drizzle&logoColor=white" alt="Drizzle">
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
<img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion">
</p>

</details>


<img src="docs/readme/divider.svg" width="100%" alt="">

<div align="center">
<sub>Made by <a href="https://github.com/syedtaj7">@syedtaj7</a> · <a href="#readme-top">Back to top ↑</a></sub>
</div>
