# vCard Personal Portfolio

A polished personal portfolio built with **Next.js 14**, **React**, **Tailwind CSS**, and an **Atomic Design** component architecture.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Architecture

This project follows **Atomic Design** principles for maximum reusability and scalability.

```
components/
├── atoms/            # Smallest building blocks
│   ├── Badge.tsx          – Pill tags (default, gold, outline, ghost)
│   ├── Button.tsx         – CTA buttons with icon support
│   ├── Divider.tsx        – Section dividers with optional label
│   ├── Avatar.tsx         – Image avatar with fallback initials
│   ├── SectionTitle.tsx   – Numbered section headings
│   └── IconButton.tsx     – Circular icon wrapper
│
├── molecules/        # Compositions of atoms
│   ├── ContactItem.tsx    – Icon + label + value contact row
│   ├── SkillGroup.tsx     – Category + badge list
│   ├── ExperienceCard.tsx – Timeline experience entry
│   ├── ProjectCard.tsx    – Project showcase card
│   ├── TestimonialCard.tsx– Quote + author card
│   ├── NavTab.tsx         – Active/inactive nav pill
│   └── SocialLink.tsx     – Social icon button with SVG icons
│
├── organisms/        # Feature-level sections
│   ├── Sidebar.tsx        – Fixed vCard sidebar with contact info
│   ├── Navigation.tsx     – Tab navigation bar
│   ├── AboutSection.tsx   – Bio + stats + skills + testimonials
│   ├── ResumeSection.tsx  – Experience + education + skills
│   ├── ProjectsSection.tsx– Project grid
│   └── ContactSection.tsx – Contact details + form
│
└── templates/        # Full page layouts
    └── PortfolioLayout.tsx– Main layout with sidebar + tabbed content
```

## 🎨 Design Tokens

Edit `tailwind.config.ts` to change the palette:

| Token | Value | Usage |
|-------|-------|-------|
| `ink` | `#0D0D0D` → `#F5F5F0` | Text, borders, backgrounds |
| `gold` | `#C9A84C` | Accents, highlights |
| `cream` | `#F5F0E8` | Page background |

## 📦 Tech Stack

- **Next.js 14** – App Router, SSR
- **React 18** – Client components for interactivity
- **TypeScript** – Fully typed
- **Tailwind CSS** – Utility-first styling
- **Lucide React** – Icons
- **clsx + tailwind-merge** – Conditional classes

## ✏️ Customization

1. Edit `lib/data.ts` to update your personal info, experience, projects, etc.
2. Place your avatar at `public/avatar.jpg`
3. Adjust colors/fonts in `tailwind.config.ts`
4. Add/remove sections in `components/templates/PortfolioLayout.tsx`
