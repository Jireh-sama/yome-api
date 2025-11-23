# 🍥 Yome API — Anime Waifu REST API

Yome API is a personal backend project built to showcase **Clean Architecture**, **Express.js best practices**, and **industry-grade backend standards**.  
The API revolves around anime *waifus* — simply because I love anime — but the real goal is to create a well-structured, maintainable, production-ready backend.

---

# 🚀 Purpose of the Project

The project aims to:

- Implement a clean, maintainable, scalable backend architecture.
- Follow industry-standard REST API conventions.
- Separate concerns using the Clean Architecture pattern.
- Use Prisma with MongoDB for schema-managed NoSQL operations.
- Ensure code quality through linting, pre-commit hooks, and best practices.

---

# 🛠 Tech Stack

| Layer / Purpose            | Technology Used      |
|----------------------------|-----------------------|
| Language                   | **TypeScript**        |
| Backend Framework          | **Node.js + Express** |
| Database                   | **MongoDB Atlas**     |
| ORM                        | **Prisma**            |
| Linting & Formatting       | **Biome**             |
| Git Hooks                  | **Husky**             |
| Architecture               | **Clean Architecture**, Repository Pattern |
| Caching                    | **Redis**             |

---

# 🗂 Folder Structure (Clean Architecture Overview)

```txt
src/
│
├── app/                         # Application layer (use cases + services)
│   ├── use-cases/               # Application actions (GetAllWaifu, CreateWaifu, etc.)
│
├── domain/                      # Core business entities (pure logic)
│   └── entities/                # Waifu entity (business model without DB fields)
│
├── infrastructure/              # Handles external operations & frameworks
│   ├── config/                  # Environment variables, app-level config
│   ├── repositories/            # Database logic (Prisma queries)
│   └── db/                      # Database client
│
├── interfaces/                  # HTTP layer (Express)
│   ├── controllers/             # Request handlers linked to use cases
│   └── routes/                  # Route definitions for each module
│
└── index.ts                     # Application entry point
```

---

# 📌 Notes

> This project is a learning exercise. The clean architecture used in the backend may not be perfectly accurate, but the goal is to learn, make mistakes, and improve over time.

---

# 📜 License

MIT License
  