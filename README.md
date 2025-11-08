# React Boilerplates

A small React + Vite starter with Tailwind CSS, basic navigation, auth screens (mock), dashboard, and reusable components.

What is included:
- Navigation (NavBar)
- Screens: Home, Login, Signup, Dashboard
- Components: Button, Input
- ProtectedRoute helper (uses localStorage 'auth' flag for mock auth)
- Tailwind CSS setup

Quick start (Windows PowerShell):

```powershell
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev

# 3) Open the address shown by Vite (http://localhost:5173 by default)
```

Notes:
- This starter uses mock auth using `localStorage.setItem('auth','true')`. Replace with your real auth calls.
- Tailwind utilities are in `src/index.css`. If your editor shows CSS errors for Tailwind directives, ensure PostCSS and Tailwind are installed and the editor is configured to use PostCSS.

Next steps you might want:
- Add form validation and API integration
- Create a centralized auth context/provider
- Add unit tests and E2E tests

Enjoy!