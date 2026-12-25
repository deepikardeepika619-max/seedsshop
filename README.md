# SEEDORA – The Green Seed Store

A full-stack React + Vite + Node.js/Express e-commerce storefront for organic, heirloom, and gardening seeds.

## Features
- **6 Seed Categories**: Vegetable Seeds, Fruit Seeds, Flower Seeds, Herb Seeds, Organic Seeds, and Gardening Seeds.
- **Role-Based Auth (`backend/routes/authRoutes.js`)**:
  - **Customer Account**: `user@seedora.in` / `SeedoraUser@123` (plus self-registration at `/login`) — place orders, submit enquiries, and track orders at `/my-orders`.
  - **Staff Admin Account**: `staff@seedora.in` / `SeedoraStaff@123` — access `/admin` to manage orders, customer enquiries, storefront content, and seed catalog products.
- **Node.js Backend (`backend/`)**: REST API with JSON file persistence in `backend/data/`.

## Running Backend & Frontend

1. **Start Backend (port 5000):**
```powershell
cd seedora-seed-shop\backend
npm install
npm start
```

2. **Start Frontend (Vite dev server):**
```powershell
cd seedora-seed-shop
npm install
npm run dev
```
