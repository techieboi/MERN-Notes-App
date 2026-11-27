# Experiment 12 - Full-Stack MERN Application on the Cloud

A notes application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and deployed on a cloud platform (Heroku or AWS). The React app is built into `client/dist` and served by the Express server, so the whole app runs as one service.

## Technologies
MongoDB (Mongoose), Express.js, React.js (Vite), Node.js, Bootstrap 5

## Run on your computer
1. Start MongoDB (or use a free MongoDB Atlas database).
2. Create a `.env` file in the main folder:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/notesdb
```
3. Install, build and start:
```
npm install
npm run build
npm start
```
4. Open http://localhost:5000

While developing, you can also run `npm start` in the main folder and `npm run dev` inside the `client` folder (open http://localhost:5173).

## API routes
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/notes | Get all notes |
| POST | /api/notes | Add a note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Deploy on Heroku
1. Create a free MongoDB Atlas cluster and copy the connection string.
2. Run these commands in the main folder:
```
heroku login
heroku create your-app-name
heroku config:set MONGO_URI="your-atlas-connection-string"
git push heroku main
heroku open
```
Heroku runs `heroku-postbuild` (builds the React app) and then starts the server using the `Procfile`.

## Deploy on AWS (EC2) - short steps
1. Launch an EC2 instance (Ubuntu), install Node.js and Git, and open port 5000 in the security group.
2. Clone the repository, create the `.env` file, then run `npm install`, `npm run build` and `npm start` (use `pm2` to keep it running).

## Author
Hardik Yadav | Roll No: J250212068 | GitHub: techieboi
