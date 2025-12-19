A full-stack expense tracking application that helps users manage shared expenses, track balances, and settle dues efficiently. The project demonstrates end-to-end application development, covering frontend UI, backend services, and database integration.

Features

User-friendly dashboard for expense tracking

Group-based expense management

Add and view shared expenses

Track who owes whom and how much

Settlement tracking for clearing dues

Responsive and modern UI

Clean separation of frontend, backend, and shared logic

Tech Stack
Frontend

React

Vite

TypeScript

Tailwind CSS

Backend

Node.js

REST-based backend services

Database

Relational database using an ORM

Centralized data models for expenses, groups, and settlements

Project Structure
├── client/        # Frontend (React + Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   └── App.tsx
│   └── package.json
│
├── server/        # Backend services
│
├── shared/        # Shared utilities and types
│
├── .gitignore
├── tsconfig.json
└── vite.config.ts

Getting Started
Prerequisites

Node.js (LTS recommended)

npm

Frontend Setup
cd client
npm install
npm run dev

The application will be available at:  http://localhost:5173


Backend Setup
cd server
npm install
npm start



Developed as a full-stack project to demonstrate practical backend and frontend engineering skills.
