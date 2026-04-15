# Newspaper Management System

A comprehensive SaaS-style portal for managing newspaper operations, including Registry, Editorial, Revenue, and Circulation modules. Built with a modern tech stack focused on performance, type safety, and relational data integrity.

## ✨ Features

- **Registry**: Manage Newspaper entities and Employees with hierarchical relationship handling.
- **Editorial**: Digital newsroom for Managing Categories and Articles.
- **Revenue**: Advertising management system connecting Advertisers with Editions.
- **Circulation**: Subscriber management and distribution tracking across various areas.
- **Real-time Stats**: Dynamic dashboard providing high-level analytics for organization performance.

## 🛠️ Technology Stack

- **Front-End**: [Next.js](https://nextjs.org/) (App Router), React 19, Tailwind CSS.
- **Back-End**: Next.js Server Actions (Node.js).
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/) (PostgreSQL).
- **Database**: [PostgreSQL](https://www.postgresql.org/).
- **Icons**: Lucide React.

## 🚀 Getting Started

1. **Clone the repository** (or copy folder).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Setup Environment Variables**:
   Create a `.env` file in the root with your connection string:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/your_database"
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## 📊 Database Schema

The system manages 10 core tables with complex foreign key relationships to ensure data consistency:
- `Newspaper`, `Employee`, `Edition`, `Article`, `Category`, `Advertiser`, `Advertisement`, `Distribution`, `Subscriber`, `Subscription`.

## 📜 Documentation

Full technical documentation and RDBMS lab details can be found in [RDBMS_Lab_Report.md](./RDBMS_Lab_Report.md).
