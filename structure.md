### Project Structure

```
|-- app
|   |-- (pages)
|   |   |-- dashboard
|   |   |   `-- page.tsx
|   |   |-- favicon.ico
|   |   |-- globals.css
|   |   |-- history
|   |   |   |-- action.ts
|   |   |   `-- page.tsx
|   |   |-- layout.tsx
|   |   |-- login
|   |   |   `-- page.tsx
|   |   |-- page.tsx
|   |   `-- profile
|   |       `-- page.tsx
|   `-- api
|       |-- attendance
|       |   |-- check-in
|       |   |   `-- route.ts
|       |   |-- check-out
|       |   |   `-- route.ts
|       |   |-- history
|       |   |   `-- route.ts
|       |   `-- status
|       |       `-- route.ts
|       |-- auth
|       |   |-- login
|       |   |   `-- route.ts
|       |   `-- logout
|       |       `-- route.ts
|       `-- docs.md
|-- certificates
|   |-- localhost-key.pem
|   `-- localhost.pem
|-- components
|   |-- attendance
|   |   |-- AttendanceCard copy.tsx
|   |   `-- AttendanceCard.tsx
|   |-- auth
|   |   `-- LogoutButton.tsx
|   |-- layout
|   |   |-- BottomNavigation.tsx
|   |   |-- Header.tsx
|   |   `-- MobileContainer.tsx
|   |-- pwa
|   |   `-- PWARegister.tsx
|   |-- shared
|   |   `-- LiveClock.tsx
|   `-- ui
|       |-- Badge.tsx
|       |-- Button.tsx
|       |-- Card.tsx
|       |-- Input.tsx
|       `-- InputDate.tsx
|-- documentation.md
|-- eslint.config.mjs
|-- lib
|   |-- api.ts
|   |-- attendance.ts
|   |-- auth.ts
|   |-- date.ts
|   |-- google-script.ts
|   `-- utils.ts
|-- next-env.d.ts
|-- next.config.ts
|-- package.json
|-- pnpm-lock.yaml
|-- pnpm-workspace.yaml
|-- postcss.config.mjs
|-- public
|   |-- file.svg
|   |-- globe.svg
|   |-- icons
|   |   |-- apple-touch-icon.png
|   |   |-- favicon-96x96.png
|   |   |-- favicon.ico
|   |   |-- favicon.svg
|   |   |-- icon-192.png
|   |   `-- icon-512.png
|   |-- next.svg
|   |-- screenshots
|   |   |-- dashboard-desktop.png
|   |   `-- dashboard-mobile.png
|   |-- site.webmanifest
|   |-- sw.js
|   |-- vercel.svg
|   `-- window.svg
|-- services
|   `-- api.ts
|-- store
|   `-- auth.ts
|-- tsconfig.json
`-- types
    |-- attendance.ts
    `-- auth.ts
```