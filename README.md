# SmartNotesAI

## 1. What the system does

SmartNotesAI is a notes management system.
Users can register, login, and manage their notes.
The system uses AI to generate a summary and tags for each note.
Users can also upload images for their notes.

---

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Cloudinary
- Google Gemini API

---

## 3. Main API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login


### Notes

POST /api/notes

GET /api/notes

GET /api/notes/:id

PUT /api/notes/:id

DELETE /api/notes/:id


---

## 4. Running Instructions

Install packages:

npm install


Run the server:

npm run dev