# YTL Concrete Volume Calculator

A simple web app that calculates the concrete volume needed for a rectangular slab.

**Version 1:** enter length (m), width (m), thickness (mm) and wastage (%, default 5).
The app shows the base volume, the wastage volume and the total in m³, and updates as you type.

Formula: `base = length × width × (thickness ÷ 1000)`, `wastage = base × wastage% ÷ 100`, `total = base + wastage`.

## Built with

React + Vite, plain JavaScript and plain CSS. No backend.

## Run it locally

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install     # first time only: downloads the libraries
npm run dev     # starts the app at http://localhost:5173
```

Other commands:

```bash
npm run build   # creates a production build in dist/
npm run preview # serves the dist/ build locally to check it
```
