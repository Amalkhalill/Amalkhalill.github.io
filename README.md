# Amal Khalil, portfolio

A MERN portfolio: MongoDB, Express, React and Node.js.

- The files in the main folder (`index.html`, `assets`, `images`, `projects`, `admin`) are the built site. GitHub Pages shows them.
- `web/` is the React source code.
- `server/` is the backend: contact messages, admin login, projects, skills and certificates.
- `render.yaml` tells Render how to run the backend.

## Change a link or add a photo

Open `config.js` in the main folder and edit it on GitHub.

- `fiverrUrl`: the link of the Fiverr button. It is a placeholder now.
- `photo`: upload a photo to `images`, then write `images/photo.jpg`.
- `apiUrl`: the address of the backend on Render. The contact form and the admin page need it.

## Run it on a computer

You need Node.js 22 and a MongoDB database.

    cd server
    npm install
    cp .env.example .env     # fill in the values
    npm run dev

    cd web
    npm install
    npm run dev

For a local test, set `apiUrl` in the main `config.js` to `http://localhost:8080`, and do not upload that change. The admin page is at `/admin`.

## Change the design

Edit `web/src` and run `npm run build` in `web`. The new site is written to the main folder. Your `config.js`, images and CV stay as they are.

## Tests

    cd server
    TEST_MONGODB_URI=mongodb://127.0.0.1:27017/portfolio_test npm test
