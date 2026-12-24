# AWS Student Builder Group MUJ - Official Website ☁️

> **Live Environment:** <https://awssbgmuj.vercel.app/>

## 🏗️ Mission & Purpose

The **AWS Student Builder Group at Manipal University Jaipur (MUJ)** is a student-driven community engineered to bridge the gap between theoretical knowledge and production-ready cloud applications. Our community provides a platform where students actively explore AWS technologies, understand how modern, scalable, and highly available systems are built, and gain hands-on experience before entering the industry. We focus on practical learning—from deploying serverless architectures to provisioning backend infrastructure.

## 🗄️ Repository Architecture

Understanding the project topology is crucial for maintaining and updating the website. Here is the primary breakdown of our frontend infrastructure:

```text
/src
 ├── main.tsx              # Mounts the app
 ├── App.tsx               # Routes: /, /event/:id, and the 404 page
 ├── /styles/global.css    # Tailwind theme, fonts, and shared classes
 │
 ├── /data                 # 🛑 THE DATA HUB. Edit these files to change site content.
 │    ├── events.ts           # EVENTS
 │    ├── team.ts             # TEAM_SESSIONS and member lists
 │    ├── faculty.ts          # FACULTY
 │    ├── linkedin.ts         # LINKEDIN_URLS, keyed by member name
 │    ├── initiatives.ts      # Initiative cards and the community link
 │    └── index.ts            # Re-exports everything above
 │
 ├── /types/index.ts       # Event, Member, Faculty, and Speaker shapes
 │
 ├── /pages                # One file per route
 │    ├── LandingPage.tsx     # Composes the homepage sections, in order
 │    ├── EventDetailsPage.tsx
 │    └── NotFoundPage.tsx
 │
 └── /components
      ├── /layout            # Navbar, Footer, Preloader (shown on every page)
      ├── /home              # Homepage sections, one component each
      ├── /events            # EventCard
      └── /brand             # Logo and visual components

/public                     # Static assets exposed to the browser
 ├── /images                # Photographs and event recaps
 ├── /people                # Team and faculty portraits
 └── /aws                   # AWS service icons
```

## ⚙️ Core Infrastructure & Features

### 1. Interactive Cloud Workflows
The "How We Work" section utilizes an interactive dashboard to simulate real cloud architecture diagrams:
* **Discover & Learn:** Compute, storage, and security foundations.
* **Interactive Labs:** Simulated terminal environments and CLI operations.
* **Architect & Build:** Client-to-API-to-Database data packet routing (Serverless).
* **Deploy & Scale:** CI/CD pipeline and global deployment visualizations.

### 2. Builder Slider
The Members section features a highly optimized, infinite-looping horizontal slider representing our builder hierarchy.

### 3. Faculty Grid
A dedicated, responsive grid highlighting our Faculty Coordinators with hover-to-reveal contact integration.

## 💻 Technology Stack

* **Framework:** React + Vite (TypeScript)
* **Styling:** Tailwind CSS (Utility-first styling)
* **Animations:** Framer Motion & Custom Native JS event loops
* **Icons:** Lucide React
* **Hosting:** Vercel (Edge Network)

## 🔄 Content Management & Updates

The entire website is strictly data-driven. **You do not need to modify any React components to update the site data.**

Open the file under **`src/data/`** that owns the list, and keep the object shape in `src/types/index.ts`:

1. **To Provision an Event:** Append an object to `EVENTS` in `src/data/events.ts`.
2. **To Update Builders (Members):** Edit the session arrays in `src/data/team.ts`. Add the member's name, position, and category, upload their portrait to `/public/people/`, and add their profile to `src/data/linkedin.ts` under that exact name.
3. **To Update Faculty:** Edit `FACULTY` in `src/data/faculty.ts`.
4. **To Update the initiatives deck:** Edit `DECK_CARDS` in `src/data/initiatives.ts`.

## 🛠️ Local Setup & Development

To spin up this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Initialize the local development server:**
   ```bash
   npm run dev
   ```
   *The environment will be accessible at `http://localhost:5173`.*

## 👥 Join the Builder Community

If you are an MUJ student and want to contribute to the website (adding features, optimizing performance, or building new components), please reach out to the core team with your GitHub username to be added as a collaborator.
