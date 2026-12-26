<div align="center">

<img src="docs/readme/banner.svg" alt="AWS Student Builder Group, Manipal University Jaipur. Learn, build, deploy." width="100%" />

[![Live Site](https://img.shields.io/badge/Live_Site-awssbgmuj.vercel.app-AD5CFF?style=for-the-badge&logo=vercel&logoColor=white)](https://awssbgmuj.vercel.app/)

![React](https://img.shields.io/badge/React-AD5CFF?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-AD5CFF?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-AD5CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-AD5CFF?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-AD5CFF?style=for-the-badge&logo=framer&logoColor=white)

[Mission](#-mission) •
[Features](#-features) •
[Architecture](#️-architecture) •
[Content Updates](#-updating-content) •
[Setup](#️-local-setup) •
[Join Us](#-join-the-builder-community)

</div>

---

## 🏗️ Mission

The **AWS Student Builder Group at Manipal University Jaipur (MUJ)** is a student-driven community bridging the gap between theory and production-ready cloud applications.

Students actively explore AWS technologies, understand how modern, scalable and highly available systems are built, and gain hands-on experience before entering the industry. The focus is practical learning, from deploying serverless architectures to provisioning backend infrastructure.

---

## ✨ Features

<table>
<tr>
<td width="33%" valign="top">

### 🔄 Cloud Workflows
The **How We Work** section is an interactive dashboard that simulates real cloud architecture diagrams.

</td>
<td width="33%" valign="top">

### 🎠 Builder Slider
A highly optimized, infinite-looping horizontal slider showing our builder hierarchy.

</td>
<td width="33%" valign="top">

### 🎓 Faculty Grid
A responsive grid of Faculty Coordinators with hover-to-reveal contact details.

</td>
</tr>
</table>

### The builder journey

<img src="docs/readme/journey.svg" alt="Discover and Learn, Interactive Labs, Architect and Build, Deploy and Scale" width="100%" />

---

## 💻 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React + Vite (TypeScript) |
| **Styling** | Tailwind CSS |
| **Animation** | Framer Motion and custom native JS event loops |
| **Icons** | Lucide React |
| **Hosting** | Vercel (Edge Network) |

---

## 🗄️ Architecture

```text
src/
├── main.tsx                  # Mounts the app
├── App.tsx                   # Routes: /, /events, /events/event:id and the 404 page
├── styles/
│   └── global.css            # Tailwind theme, fonts and shared classes
├── data/                     # 🛑 THE DATA HUB: edit these to change content
│   ├── events.ts             # EVENTS
│   ├── team.ts               # TEAM_SESSIONS and member lists
│   ├── faculty.ts            # FACULTY
│   ├── linkedin.ts           # LINKEDIN_URLS, keyed by member name
│   ├── initiatives.ts        # Initiative cards and the community link
│   └── index.ts              # Re-exports everything above
├── types/
│   └── index.ts              # Event, Member, Faculty and Speaker shapes
├── pages/                    # One file per route
│   ├── LandingPage.tsx       # Composes the homepage sections, in order
│   ├── EventsPage.tsx        # All listed events (/events)
│   ├── EventDetailsPage.tsx  # Single event details & recap (/events/event:id)
│   └── NotFoundPage.tsx
└── components/
    ├── layout/               # Navbar, Footer, Preloader (on every page)
    ├── home/                 # Homepage sections, one component each
    ├── events/               # EventCard (preview on home, interactive on /events)
    └── brand/                # Logo and visual components

public/                       # Static assets exposed to the browser
├── images/                   # Photographs and event recaps
├── people/                   # Team and faculty portraits
└── aws/                      # AWS service icons
```

---

## 🔄 Updating Content

> [!TIP]
> The site is data-driven. **You don't need to touch any React component to update content.**

Edit the file in `src/data/` that owns the list, and keep the object shape defined in `src/types/index.ts`.

| To do this | Edit | What to change |
| :--- | :--- | :--- |
| 📅 Add an event | `src/data/events.ts` | Append an object to `EVENTS` (home shows 3 latest; `/events` lists all) |
| 👥 Update members | `src/data/team.ts` | Edit the session arrays |
| 🎓 Update faculty | `src/data/faculty.ts` | Edit `FACULTY` |
| 🃏 Update initiatives | `src/data/initiatives.ts` | Edit `DECK_CARDS` |

<details>
<summary><b>👤 Adding a new member, step by step</b></summary>
<br/>

1. Add their name, position and category to the session array in `src/data/team.ts`.
2. Upload their portrait to `public/people/`.
3. Add their profile to `src/data/linkedin.ts`.

> [!IMPORTANT]
> The name in `linkedin.ts` must **exactly match** the name in `team.ts`.

</details>

---

## 🛠️ Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/anmolsrivastava073/aws-cloud-club.git
cd aws-cloud-club

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The site will be available at `http://localhost:5173`.

---

## 👥 Join the Builder Community

Are you an MUJ student who wants to add features, optimize performance or build new components? **Reach out to the core team with your GitHub username** to be added as a collaborator.

<div align="center">

**Built with 💜 by the AWS Student Builder Group, MUJ**

</div>
