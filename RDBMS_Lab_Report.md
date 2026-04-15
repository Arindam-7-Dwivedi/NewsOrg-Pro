# RDBMS Lab Report
## Front-End & Back-End Connectivity (CRUD Operations)

**Objective**: To be able to create database connectivity and integration between a front-end application and a relational database.

**Total Marks**: 10
**Expected Outcome of Experiment**: CO3: Utilize SQL for Relational Database Operations
**Resources used**: PostgreSQL for backend, Next.js for Frontend

---

### Student Details
*Student 1 Name*: __________________________
*Student 1 Roll No*: ________________________
*Student 2 Name*: __________________________
*Student 2 Roll No*: ________________________

**Class / Division**: _________________________
**Subject**: RDBMS Lab
**Faculty Name**: _____________________________
**Date of Submission**: ______________________

---

### 1. Problem Statement
*(Please write the specific problem statement assigned to your group here)*

---

### 2. Technologies Used
- **Front-End Technology**: Next.js (React Framework) with Tailwind CSS for styling.
- **Back-End / Server Language**: Next.js Server Actions (Node.js environment).
- **Database Used**: PostgreSQL (Relational Database).
- **ORM / Query Builder**: Drizzle ORM for type-safe database interactions.
- **Tool/IDE Used**: Visual Studio Code (VS Code).

---

### 3. Database Design

#### CREATE TABLE Queries:
```sql
-- Newspaper Table
CREATE TABLE newspaper (
    newspaper_id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    language TEXT NOT NULL,
    publisher TEXT NOT NULL
);

-- Advertiser Table
CREATE TABLE advertiser (
    advertiser_id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    contact_no TEXT NOT NULL
);

-- Distribution Table
CREATE TABLE distribution (
    dist_id SERIAL PRIMARY KEY,
    area TEXT NOT NULL,
    copies INTEGER NOT NULL
);

-- Category Table
CREATE TABLE category (
    category_id SERIAL PRIMARY KEY,
    category_name TEXT NOT NULL
);

-- Edition Table
CREATE TABLE edition (
    edition_id SERIAL PRIMARY KEY,
    edition_date DATE NOT NULL,
    city TEXT NOT NULL,
    newspaper_id INTEGER NOT NULL REFERENCES newspaper(newspaper_id)
);

-- Employee Table
CREATE TABLE employee (
    emp_id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    salary NUMERIC(12, 2) NOT NULL,
    newspaper_id INTEGER NOT NULL REFERENCES newspaper(newspaper_id)
);

-- Subscriber Table
CREATE TABLE subscriber (
    subscriber_id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    edition_id INTEGER NOT NULL REFERENCES edition(edition_id),
    dist_id INTEGER NOT NULL REFERENCES distribution(dist_id)
);

-- Subscription Table
CREATE TABLE subscription (
    subscription_id SERIAL PRIMARY KEY,
    plan_type TEXT NOT NULL,
    duration TEXT NOT NULL,
    subscriber_id INTEGER NOT NULL UNIQUE REFERENCES subscriber(subscriber_id)
);

-- Article Table
CREATE TABLE article (
    article_id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    context TEXT NOT NULL,
    publish_date DATE NOT NULL,
    emp_id INTEGER NOT NULL REFERENCES employee(emp_id),
    edition_id INTEGER NOT NULL REFERENCES edition(edition_id),
    category_id INTEGER NOT NULL REFERENCES category(category_id)
);

-- Advertisement Table
CREATE TABLE advertisement (
    ad_id SERIAL PRIMARY KEY,
    ad_type TEXT NOT NULL,
    cost NUMERIC(12, 2) NOT NULL,
    edition_id INTEGER NOT NULL REFERENCES edition(edition_id),
    advertiser_id INTEGER NOT NULL REFERENCES advertiser(advertiser_id)
);
```

#### INSERT Queries:
```sql
-- Initial Records for Newspaper
INSERT INTO newspaper (name, language, publisher) VALUES 
('The Daily Times', 'English', 'Times Group'),
('Samachar Darpan', 'Hindi', 'Public Relations Dept');

-- Initial Records for Categories
INSERT INTO category (category_name) VALUES 
('Politics'), ('Sports'), ('Technology'), ('Business');

-- Initial Records for Employees
INSERT INTO employee (name, role, salary, newspaper_id) VALUES 
('John Doe', 'Editor', 75000.00, 1),
('Jane Smith', 'Reporter', 50000.00, 1);

-- Initial Records for Distribution
INSERT INTO distribution (area, copies) VALUES 
('South Mumbai', 5000),
('Bandra East', 3000);
```

---

### 4. Database Connectivity
The front-end (Next.js) connects to the PostgreSQL database using **Drizzle ORM** and the `pg` (node-postgres) driver. We use a **Connection Pool** to manage multiple concurrent database connections efficiently.

**Connection Logic (`src/db/index.ts`):**
```typescript
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });
```
- **Environment Variables**: The `DATABASE_URL` is stored in a `.env` file for security.
- **Drizzle ORM**: It provides a type-safe API to interact with the database, mapping TypeScript objects to SQL tables.

---

### 5. CRUD Operations Implementation

#### Create Operation:
New records are inserted using the `db.insert()` method provided by Drizzle. In our application, we use **Next.js Server Actions** to handle form submissions securely on the server.
```typescript
// Example: Creating a new Newspaper
export async function createNewspaper(formData: FormData) {
  const name = formData.get("name") as string;
  const language = formData.get("language") as string;
  const publisher = formData.get("publisher") as string;

  await db.insert(schema.newspaper).values({ name, language, publisher });
  revalidatePath("/"); // Refreshes the UI
}
```

#### Read Operation:
Records are retrieved using `db.select()`. We often use `.leftJoin()` to fetch related data (e.g., getting an employee and their newspaper name in one query).
```typescript
// Example: Fetching all employees with their newspaper names
export async function getEmployees() {
  return await db.select({
    empId: schema.employee.empId,
    name: schema.employee.name,
    newspaperName: schema.newspaper.name,
  })
  .from(schema.employee)
  .leftJoin(schema.newspaper, eq(schema.employee.newspaperId, schema.newspaper.newspaperId));
}
```

#### Update Operation:
Existing records are modified using `db.update()`. We identify the record to update using the `.where()` clause with its Primary Key.
```typescript
// Example: Updating a Newspaper
export async function updateNewspaper(id: number, data: any) {
  await db.update(schema.newspaper)
    .set(data)
    .where(eq(schema.newspaper.newspaperId, id));
  revalidatePath("/");
}
```

#### Delete Operation:
Records are removed using `db.delete()`. This operation also requires a `.where()` clause to ensure only the intended record is deleted.
```typescript
// Example: Deleting a Newspaper
export async function deleteNewspaper(id: number) {
  await db.delete(schema.newspaper)
    .where(eq(schema.newspaper.newspaperId, id));
  revalidatePath("/");
}
```

---

### 6. Screenshots
*(Please insert your screenshots here demonstrating the following operations)*:
- **Insert (Create) operation**
- **Display/View (Read) operation**
- **Update operation**
- **Delete operation**

---

### 7. Conclusion
In this experiment, I learned how to establish a robust connection between a modern React-based front-end (Next.js) and a relational database (PostgreSQL). By implementing the four core CRUD operations, I gained a deeper understanding of:
1. **Schema Design**: Translating complex business logic into normalized relational tables.
2. **Type Safety**: Using Drizzle ORM to prevent runtime errors when interacting with the database.
3. **Server-Side Logic**: Utilizing Server Actions to handle data mutations securely without exposing database credentials to the client.
4. **Data Integrity**: Implementing foreign keys and constraints to ensure consistent data across related tables.

This project provided hands-on experience in building a full-stack SaaS application from scratch, focusing on the seamless flow of data from the database to the user interface.
