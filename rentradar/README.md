# RentRadar

## Run (Node 18+)
    cd frontend
    npm install
    npm run dev
Open the URL shown (usually http://localhost:5173).
Phone only: upload this folder to a GitHub repo, open a Codespace, run the same commands.

## Structure (now)
    frontend/
      index.html, package.json, *.config.js
      src/main.jsx, App.jsx, index.css
      src/components/  Layout, Logo, SearchBar, PropertyCard
      src/pages/       Home, Properties, Soon
      src/data/        properties.js (demo only)
      src/services/    propertyService.js
Added later: backend/src/{config,models,routes,controllers,middleware} and server.js

## Dependencies
React, React Router, Lucide, Vite, Tailwind, PostCSS, Autoprefixer.
Later: express, mongoose, bcrypt, jsonwebtoken, multer, leaflet, react-leaflet.

## Roadmap
1 UI, 2 search and details, 3 map, 4 API, 5 MongoDB, 6 auth and roles, 7 dashboards, 8 testing and deploy.
