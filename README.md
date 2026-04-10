# SkillsJourney – Interactive Learning Platform

This project is built based on the provided Figma design. The design included two main parts, so the implementation is divided into two separate sections in the project: Task 1 and Task 2.

---

## Project Structure

### Task 1

* Route: `/task1`
* This section focuses on the feature UI.
* It includes interactive cards and animations.
* Cards change content on hover and show different slides.
* Layout is responsive and follows the Figma design.

---

### Task 2 (Dashboard)

* Route: `/dashboard`
* In the Figma, this is referred to as Task 2.
* In this project, Task 2 is implemented as the Dashboard.
* This includes the main user interface with navigation and layout.
* It supports both mobile and desktop views.

---

## Important Note

Even though the Figma mentions Task 1 and Task 2:

* Task 1 is implemented as a separate page (`/task1`)
* Task 2 is implemented as the Dashboard (`/dashboard`)

So whenever referring to Task 2, it means the Dashboard in this project.

---

## Technologies Used

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion

---

## Installation and Setup

1. Clone the repository

```bash
git clone <your-repo-url>
cd <project-folder>
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Open in browser

```
http://localhost:3000
```

---

## Routes

* `/` → Home page
* `/task1` → Task 1 (Feature section)
* `/dashboard` → Task 2 (Dashboard)

---

## Summary

The project follows the Figma structure but is organized into separate routes for better clarity and implementation. Task 2 is represented as the Dashboard in the application.
