# NRS.dev — Full-Stack Developer & UI Engineer Portfolio

A modern, responsive developer portfolio built with **Next.js (App Router)** and **Tailwind CSS**, dynamically powered by a **Django REST Framework** backend.

**Live Demo:** [nrs-portfolio.vercel.app](https://nrs-portfolio.vercel.app)  
**Author:** Md Nafijur Rahman (`Nafijur Rahman Sadi`)

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Styling:** Tailwind CSS, Custom Grid Animations
- **Icons:** Lucide React
- **Backend Integration:** Native `fetch` with Incremental Static Regeneration (`revalidate: 60`)
- **Deployment:** Vercel

## Key Features

- **Dynamic Hero & Developer Config Card:** Real-time availability badge, bio, core stack, and live project/article counters fetched from Django.
- **Interactive Project Archive (`/projects`):** Instant client-side category filtering (`Full-Stack`, `Frontend`, `UI/UX`, `Backend/API`) and keyword search with slug-based detail pages (`/projects/[title]`).
- **Engineering Blog (`/blogs`):** Filterable technical articles with read-time indicators and dynamic detail views (`/blogs/[title]`).
- **Services & Solutions:** Dynamic service cards managed via Django Admin.
- **Direct Email Contact Form:** Asynchronous form submission connected to `/api/contact/` with instant Gmail delivery and status feedback.
- **Fully Responsive:** Optimized across mobile, tablet, and desktop viewports.

## Project Structure

```text
src/
├── app/
│   ├── blogs/
│   │   ├── [title]/page.js   # Dynamic blog detail page
│   │   └── page.js           # Blog archive (Server Component)
│   ├── projects/
│   │   ├── [title]/page.js   # Dynamic project detail page
│   │   └── page.js           # Projects archive (Server Component)
│   ├── globals.css
│   ├── layout.js
│   └── page.js               # Dynamic landing page
├── components/
│   ├── BlogsClient.js        # Blog search & category filter
│   ├── Footer.js
│   ├── HomeContactForm.js    # Interactive contact form
│   ├── Navbar.js
│   └── ProjectsClient.js     # Project search & category filter
└── lib/
    └── api.js                # Django REST API service layer