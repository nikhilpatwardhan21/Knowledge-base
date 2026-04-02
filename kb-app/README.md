# Knowledge Base — React + Tailwind CSS

Pixel-accurate replication of the Figma design using React and Tailwind CSS.

## Tech Stack
- **React 18** — functional components + hooks
- **Tailwind CSS v3** — all styling via utility classes (no inline styles)
- **Primary:** `#4F46E5` | **Secondary:** `#1E1B4B`

## Folder Structure

```
src/
├── assets/
│   └── icons.jsx                  # All SVG icon components
├── components/
│   ├── layout/
│   │   ├── TopNavbar.jsx          # Dark top navigation bar
│   │   └── Sidebar.jsx            # Left sidebar (MY PROJECTS, ORCHESTRATOR, ADMIN)
│   └── ui/
│       ├── ArticleCard.jsx        # Knowledge base card with 3-dot menu
│       ├── Pagination.jsx         # Bottom pagination bar
│       └── CreateNewModal.jsx     # Slide-in panel (Screen 2 from Figma)
├── pages/
│   └── KnowledgeBasePage.jsx      # Main page — grid + search + state
├── App.js                         # Root layout
├── index.js                       # Entry point
└── index.css                      # Tailwind directives
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Install Tailwind CSS v3
npm install -D tailwindcss@3.4.1 postcss@8.4.35 autoprefixer@10.4.17

# 3. Generate Tailwind config
npx tailwindcss init -p

# 4. Start
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Screens Implemented

| Screen | Description |
|--------|-------------|
| Screen 1 | Dark top navbar, sidebar with sections, 3-col article card grid, pagination |
| Screen 2 | Slide-in panel with Name, Description, Vector Store, LLM Embedding Model fields |
