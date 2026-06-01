Gensler-Inspired Corporate Hub
A premium, high-contrast digital hub application mirroring the sleek, modern architectural design language of Gensler. This project features a fully responsive design, custom video-background transitions, structured content sliders, global navigation matrices, and standalone authentication workflows built using React, Tailwind CSS, and Lucide Icons.

🚀 Key Features
Responsive Video Hero Section: Fluid 4-slide media carousel with automatic fallback play processing, cross-device structural sizing, touch/click pagination, and global keybind listeners (ArrowLeft / ArrowRight).

Contextual Framing Layout: Fully preserved hero components across desktop and mobile formats, intelligently managing text visibility fields without upending structural alignment.

Branded Navigation Header: Clean action bar architecture anchoring links tightly alongside modern logo treatments, fitted with interactive token controls (Search, Share, Sign In, and high-contrast primary callouts).

Clean Authentication Views: Streamlined, field-validated Login and Register form cards designed with elevated visual contrast against optimized neutral system canvases.

Minimalist Identity Profile Matrix: Simplified dashboard overview containing core system parameters (Username, Email Account, and Access Tier Rank).

🛠️ Built With
React 18 (Functional State Composability & Hooks)

Tailwind CSS (Utility-First Design Layout Infrastructure)

Lucide React (Consistent UI Icon Packaging)

📂 Project Architecture
A quick look at how the core visual nodes are organized within the source directory:

Plaintext
src/
├── assets/
│ ├── vid.mp4 # Dynamic Slide Backgrounds
│ ├── vid2.mp4
│ ├── vid3.mp4
│ └── vid4.mp4
├── components/
│ ├── Header.jsx # Premium Action & Anchor Navbar Frame
│ ├── GenHero.jsx # Fluid Video Carousel & Hotkeys
│ ├── Login.jsx # Access Portal Interface
│ ├── Register.jsx # Core Profile Provisioning Form
│ └── Profile.jsx # Simplified Overview Matrix Dashboard
├── App.jsx # View Lifecycle Root Container
└── main.jsx # Framework Bootstrapper Entry Point
⚡ Quick Start Setup
Follow these steps to run the client workspace locally:

1. Clone the Workspace Container
   Bash
   git clone https://github.com/your-username/your-repository-name.git
   cd your-repository-name
2. Install Project Dependencies
   Bash
   npm install
3. Initialize the Development Engine
   Bash
   npm run dev
   Open your browser to the local network port indicated by Vite (typically http://localhost:5173) to view the application.

🎨 Global Design Standards
To preserve the elite corporate design style, the components share a cohesive design language:

Primary Crimson Accent Color: #E51B24 (Gensler Identity Primary Red)

System Layout Background Tint: bg-neutral-100 (Provides a sharp drop-shadow depth contrast for white cards)

Typography Weights: font-black for headers, font-semibold for secondary links, and tracking tracking bounds (tracking-tight / tracking-widest).
