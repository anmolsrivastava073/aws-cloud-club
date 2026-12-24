<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:232F3E,100:FF9900&height=220&section=header&text=AWS%20Student%20Builder%20Group&fontSize=44&fontColor=ffffff&fontAlignY=36&desc=Manipal%20University%20Jaipur&descSize=20&descAlignY=57&animation=fadeIn" alt="AWS Student Builder Group, Manipal University Jaipur" width="100%" />

### ☁️ Learn the cloud by building on it

[![Live Site](https://img.shields.io/badge/Live_Site-awssbgmuj.vercel.app-FF9900?style=for-the-badge&logo=vercel&logoColor=white)](https://awssbgmuj.vercel.app/)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)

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

```mermaid
flowchart LR
    A["🔍 Discover & Learn<br/>Compute · Storage · Security"] --> B["🧪 Interactive Labs<br/>Terminals · CLI"]
    B --> C["📐 Architect & Build<br/>Client → API → Database"]
    C --> D["🚀 Deploy & Scale<br/>CI/CD · Global deployment"]
```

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
├── App.tsx                   # Routes: /, /event/:id and the 404 page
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
│   ├── EventDetailsPage.tsx
│   └── NotFoundPage.tsx
└── components/
    ├── layout/               # Navbar, Footer, Preloader (on every page)
    ├── home/                 # Homepage sections, one component each
    ├── events/               # EventCard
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
| 📅 Add an event | `src/data/events.ts` | Append an object to `EVENTS` |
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

**Built with 🧡 by the AWS Student Builder Group, MUJ**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:232F3E,100:FF9900&height=100&section=footer" alt="" width="100%" />

</div>
