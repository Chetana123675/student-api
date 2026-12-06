# Student Management REST API
Node.js + Express.js + MongoDB (Mongoose). Database runs on **MongoDB Atlas (cloud)**, so no local MongoDB is needed.

## 1. Setup MongoDB Atlas (free, no download)
1. Go to https://www.mongodb.com/cloud/atlas and sign up.
2. Create a free **M0** cluster (any region, e.g. Mumbai).
3. **Database Access** -> Add New Database User -> set a username and password (avoid special characters in the password).
4. **Network Access** -> Add IP Address -> **Allow access from anywhere (0.0.0.0/0)**.
5. **Database** -> Connect -> Drivers -> copy the connection string.
   Add the database name `studentdb` before the `?`.

## 2. Run locally
```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
# edit .env and paste your MONGO_URI
npm run dev
```
Open http://localhost:5000 to see the web page (frontend). The API itself is at /api/students.

## 3. API Endpoints
| Method | Endpoint             | Description                      |
|--------|----------------------|----------------------------------|
| POST   | /api/students        | Create a student                 |
| GET    | /api/students        | List (filters: course, grade; pagination: page, limit) |
| GET    | /api/students/:id    | Get one student                  |
| PUT    | /api/students/:id    | Update a student                 |
| DELETE | /api/students/:id    | Delete a student                 |

Status codes used: 200, 201, 400 (validation / bad ID / bad JSON), 404, 409 (duplicate email), 500.

## 4. Test with Postman
1. Postman -> Import -> select `postman_collection.json`.
2. Run **Create Student**, copy the `_id` from the response, set it in the collection variable `id`.
3. Run the other requests. Take screenshots of every response for your report.
4. After deployment, change the `baseUrl` variable to your Render URL and test again.

## 5. Deploy on Render (free)
1. Push this folder to a GitHub repository (`.env` is git-ignored).
2. https://render.com -> New -> **Web Service** -> connect the repo.
3. Build command: `npm install`  |  Start command: `npm start`
4. Environment -> add `MONGO_URI` (same Atlas string).
5. Deploy. Your API will be live at `https://<name>.onrender.com/api/students`.
   (Free tier sleeps after inactivity, so the first request may take about 50 seconds.)
