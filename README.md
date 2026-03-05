# GoGoXpress Earnings Page

This is a React + Tailwind CSS implementation of the GoGoXpress "For Processing" earnings page design from Figma.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

- `src/components/` - React components
  - `ForProcessing.tsx` - Main page component
  - `MainNavigationIcons.tsx` - Navigation icon component
  - `RightDrawerIcons.tsx` - Drawer icon component
  - `DesktopSidebarMenuItem.tsx` - Sidebar menu item component
- `src/App.tsx` - Root app component
- `src/main.tsx` - Entry point
- `src/index.css` - Global Tailwind CSS styles
- `index.html` - HTML template
- `tailwind.config.js` - Tailwind CSS configuration
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration

## Design Reference

Based on Figma design: https://www.figma.com/design/SB3McoAjiToU20DDeEK3d3/Earnings

## Technologies

- React 18
- TypeScript
- Tailwind CSS
- Vite
