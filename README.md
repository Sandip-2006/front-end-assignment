# Front-End Assignment – React + TypeScript + Tailwind + Storybook

This project is built as part of the internship assignment.  
It demonstrates **InputField** and **DataTable** components with different states, variants, and behaviors.  

---

## 🚀 Tech Stack
- **React 18 (with TypeScript)** – UI components
- **Vite** – Fast build tool & dev server
- **TailwindCSS** – Utility-first CSS
- **Storybook 8 (React-Vite)** – Component previews & documentation
- **Vitest + React Testing Library** – Unit testing

---

## 📂 Project Structure
front-end-assignment-ts-storybook/
├── src/
│ ├── components/
│ │ ├── InputField.tsx
│ │ ├── DataTable.tsx
│ │ ├── InputField.stories.tsx
│ │ └── DataTable.stories.tsx
│ ├── App.tsx
│ ├── main.tsx
│ └── index.css
├── .storybook/
│ ├── main.ts
│ └── preview.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md


---

## ⚡ Features

### 🔹 InputField Component
- Variants: `outlined`, `filled`, `ghost`
- Sizes: `sm`, `md`, `lg`
- States: default, disabled, error, helper text
- Password toggle (Show/Hide)
- Clear button (×)

### 🔹 DataTable Component
- Configurable columns
- Sorting (ASC/DESC)
- Row selection (checkbox)
- Loading & Empty states

---

## 🛠 Setup & Run

### 1. Clone or Download
```bash
git clone https://github.com/your-username/front-end-assignment-ts-storybook.git
cd front-end-assignment-ts-storybook
```

### 2. Install Dependencies
```bash
npm install
```

### 3.Run Development Server
```bash
npm run dev
```
### 4. Run Storybook
```bash
npm run storybook
```