# GameBoy Portfolio

A personal portfolio styled as a classic GameBoy — boot animation, an
RPG-style main menu, and a "load cartridge" effect for opening projects.
Navigate with arrow keys + Enter (A) / Escape (B), or click the on-screen
buttons.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Personalize it

Almost everything you need to change lives in one file:

```
src/data/content.ts
```

Edit your name, tagline, about text, projects, skills, and contact info
there. Replace the placeholder `PROJECT_01/02/03` entries with your real
repos once you have a couple of original (non-forked) projects to show.

If you want to change the theme colors, they're CSS variables at the top of
`src/index.css`.

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/`.

## Deploy to Vercel

1. Push this project to a new GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click
   "Add New Project", and import the repo.
3. Vercel auto-detects Vite — leave the defaults and click Deploy.
4. Add the live URL to your GitHub profile bio and pin the repo.

## Structure

```
src/
  data/content.ts        <- edit this for your own content
  components/
    GameBoyShell.tsx      <- the console shell, screen frame, buttons
    GameBoyShell.css
    screens/
      BootScreen.tsx
      MainMenu.tsx
      AboutScreen.tsx
      ProjectsScreen.tsx
      SkillsScreen.tsx
      ContactScreen.tsx
  App.tsx                 <- navigation state machine (keyboard + buttons)
  App.css                 <- screen content styling
  index.css               <- global theme variables (colors, fonts)
```
