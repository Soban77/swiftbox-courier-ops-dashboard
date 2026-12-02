# SwiftBox Couriers — Frontend (Task 2)

React + Vite frontend application for **SwiftBox Couriers** dispatchers to sign in, view real-time shipment status metrics (**Total Shipments**, **Pending**, and **Delivered**), and filter pending deliveries[cite: 2].

## Features

- **Authentication & Route Protection:** Login form with client-side input validation, JWT storage in `localStorage`, automatic `Authorization: Bearer <token>` header injection via Axios, and automatic redirect to `/login` for unauthenticated users[cite: 2].
- **KPI Overview Cards:** Client-side calculation and display of **Total Shipments**, **Pending**, and **Delivered** counts from fetched shipment records[cite: 2].
- **Pending Filter & Shipment Table:** Toggle between all shipments and `Pending`-only shipments, complete with status badges, formatted timestamps, manual refresh, and loading/error/empty states[cite: 2].
- **Responsive Layout:** Adapts across desktop and mobile viewports using CSS grid and flexbox.

## Project Structure

```text
frontend/
├── src/
│   ├── api/
│   │   └── axiosClient.js
│   ├── components/
│   │   ├── KpiCards.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── ShipmentList.jsx
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   └── LoginPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js