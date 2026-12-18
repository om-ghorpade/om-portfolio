# Om Ghorpade — Developer Portfolio

A clean, responsive personal portfolio built with **React**, **Vite**, and **Tailwind CSS v4** using a minimalist light-mode ("Crisp Paper") design. Built to showcase my software development projects, internship experience, technical training, and core skills for entry-level **Java Backend** and **Full-Stack Developer** roles.

🔗 **Live Demo:**[ https://YOUR-VERCEL-URL.vercel.app ](https://om-portfolio-amber.vercel.app/)
📄 **Resume:** Included in `public/Om_Ghorpade_Resume.pdf`

---

## ✨ Features

- **Minimalist "Crisp Paper" Theme** — Clean dot-grid hero section, high-contrast typography, and consistent spacing powered by Tailwind CSS v4 `@theme` tokens.
- **Centralized Data Architecture** — All profile info, projects, experience, training, education, and skills live in `src/data/portfolioData.js` for fast, zero-hassle updates.
- **Direct Gmail Compose Integration** — Email links open a pre-filled Gmail compose window (with subject and body) instead of forcing local `mailto:` clients like Outlook.
- **Resume Viewer / Download** — Direct access to `Om_Ghorpade_Resume.pdf` served from `public/`.
- **Responsive Across Devices** — Mobile-friendly navigation, project grid, and timeline layout.
- **Custom Inline Brand SVGs** — Clean GitHub and LinkedIn icons without deprecated `lucide-react` brand imports.

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React + inline SVGs
- **Deployment:** Vercel 

---

## 📂 Project Structure

```text
om-portfolio/
├── public/
│   └── Om_Ghorpade_Resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Skills.jsx
│   │   └── Contact.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md

🚀 Run Locally
Clone the repository

Bash
git clone https://github.com/CodeRed2410/om-portfolio.git
cd om-portfolio
Install dependencies

Bash
npm install
Start the development server

Bash
npm run dev
Build for production

Bash
npm run build

📬 Contact
Email: omghorpadee@gmail.com

Location: Pune, Maharashtra, India

GitHub: https://github.com/CodeRed2410

LinkedIn: https://www.linkedin.com/in/om-ghorpade-50407131a/


Built with React, Vite, and Tailwind CSS.
