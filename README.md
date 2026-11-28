# 🏡 Wanderlust

A full-stack Airbnb-style web application where users can browse, create, edit and delete property listings, sign up and log in securely, and leave star-rated reviews. Built with **Node.js, Express, MongoDB and EJS** following an MVC-style structure.

---

## ✨ Features

- **Listings (CRUD):** create, view, edit and delete property listings
- **Authentication:** sign up, log in and log out using Passport.js (local strategy) with session-based login
- **Authorization:** only a listing's owner can edit or delete it, and only a review's author can delete that review
- **Reviews & ratings:** add reviews with a 1–5 star rating (Starability), shown on each listing page
- **Smart redirects:** after logging in, users return to the page they originally tried to open
- **Flash messages:** success and error feedback for every action (listing created, login required, and so on)
- **Validation:** server-side schema validation with Joi, plus client-side Bootstrap form validation
- **Error handling:** custom `ExpressError` class, async wrapper, 404 page and a global error handler
- **Data cleanup:** deleting a listing also deletes its reviews through Mongoose middleware
- **Reusable layout:** shared navbar, footer and boilerplate using `ejs-mate`

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express |
| Database | MongoDB with Mongoose |
| Templating | EJS, ejs-mate |
| Authentication | Passport.js, passport-local, passport-local-mongoose |
| Sessions | express-session, connect-flash, cookie-parser |
| Validation | Joi |
| Styling | Bootstrap 5, Starability (star ratings) |
| Other | method-override |

---

## 📁 Project Structure

```
Wanderlust/
├── app.js                # App setup, middleware, routes mounting, error handling
├── middleware.js         # isLoggedIn, isOwner, isReviewAuthor, validation, redirect helpers
├── schema.js             # Joi schemas for listings and reviews
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── views/
│   ├── layouts/          # boilerplate.ejs
│   ├── includes/         # navbar, footer
│   ├── listings/
│   └── users/
├── public/
│   ├── css/
│   └── js/
└── utils/
    ├── wrapAsync.js
    └── ExpressError.js
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/Wanderlust.git
cd Wanderlust

# 2. Install dependencies
npm install

# 3. Make sure MongoDB is running, then start the server
node app.js
```

The app connects to `mongodb://127.0.0.1:27017/wanderlust` and runs at **http://localhost:8080**.

> **Note:** this project uses **Mongoose 8** with **passport-local-mongoose 8**. Mongoose 9 changed how `pre` hooks work and breaks the plugin's `User.register()`.

---

## 🔐 How Authentication Works

1. A user signs up through `User.register()`, which stores a salted and hashed password (the plain password is never saved).
2. On login, Passport's local strategy verifies the credentials.
3. `serializeUser` saves the user's identity in the session, and `connect.sid` (a signed, `httpOnly` cookie) carries the session id to the browser.
4. On later requests, `deserializeUser` loads the user into `req.user`, and `res.locals.currUser` makes it available in every template.

---

## 🛣️ Routes Overview

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/listings` | All listings | Public |
| GET | `/listings/new` | New listing form | Logged in |
| POST | `/listings` | Create a listing | Logged in |
| GET | `/listings/:id` | Listing details with reviews | Public |
| GET | `/listings/:id/edit` | Edit form | Owner |
| PUT | `/listings/:id` | Update a listing | Owner |
| DELETE | `/listings/:id` | Delete a listing and its reviews | Owner |
| POST | `/listings/:id/review` | Add a review | Logged in |
| DELETE | `/listings/:id/review/:reviewId` | Delete a review | Review author |
| GET / POST | `/signup` | Register | Public |
| GET / POST | `/login` | Log in | Public |
| GET | `/logout` | Log out | Logged in |

*Route paths may differ slightly depending on how you named them in your routers.*

---

## 🧠 What I Learned

- Structuring an Express app with `Router` and `mergeParams`
- Modelling one-to-many relations in MongoDB with references and `populate`
- Mongoose middleware (`post("findOneAndDelete")`) for cascading deletes
- Sessions, cookies and flash messages, and how `res.locals` shares data with templates
- Authentication and authorization with Passport.js
- Centralised error handling and validation with Joi
- Debugging real-world version conflicts between packages

---

## 🔮 Future Improvements

- Image uploads for listings
- Search and category filters
- Maps integration for listing locations
- Booking system and payments

---

## 👤 Author

Built by **Mridul**.

---

## 📄 License

This project is for learning purposes. Feel free to fork and build on it.
