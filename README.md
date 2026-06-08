# React 19 Persistent Todo List 🚀

A high-performance, type-safe Todo application built to master the state management patterns of **React 19** and automated **CI/CD pipelines**.

## 🌟 Overview
This project was developed as part of an upskilling journey to bridge the gap between academic theory and real-world market requirements. While my primary focus is the **Boulisa** logistics platform, this application serves as a demonstration of clean frontend architecture, custom hook logic, and automated deployment.

### 🔗 [View Live Demo](https://tuhamiv.github.io/react-todo-persistence/)

## 🛠️ Tech Stack
- **Framework:** React 19
- **Language:** TypeScript (Strictly typed domain models)
- **Styling:** Tailwind CSS v4 (Modern utility-first CSS)
- **Build Tool:** Vite
- **CI/CD:** GitHub Actions

## 🧠 Technical Highlights

### 1. Custom Persistence Hook
Instead of cluttering components with side effects, I engineered a custom hook `usePersistenceTasks`. This hook acts as a synchronization layer between the React state and `localStorage`, ensuring a seamless user experience across sessions even after page refreshes.

### 2. Modern React 19 Patterns
- **Unique Identifiers:** Utilized `crypto.randomUUID()` for robust key generation.
- **Performance Optimization:** Implemented `useRef` for input handling to prevent unnecessary re-renders during user typing.
- **React 19 Readiness:** Leveraged the latest state update optimizations.

### 3. Automated Deployment (DevOps)
The project features a fully automated CI/CD pipeline. Every push to the `main` branch triggers a GitHub Action that:
- Installs dependencies using `npm ci` for environment consistency.
- Builds production-ready assets.
- Deploys the result to **GitHub Pages**.

> **Note:** The deployment workflow was implemented with guidance from [sitek94/vite-deploy-demo](https://github.com/sitek94/vite-deploy-demo).

## 🚀 Getting Started

1. **Clone the repository:**
    ```bash
   git clone https://github.com/tuhamiv/react-todo-persistence.git

2. **Install dependencies:**
    ```bash
   npm install
   
3. **Run in development mode:**
    ```bash
   npm run dev

## 🙏 Credits
Special thanks to **Yehia Tech** for the React 19 course content, which provided the foundation for exploring these modern frontend patterns.
