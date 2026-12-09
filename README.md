# User Profile Card Generator

A beginner-friendly full-stack web application built with **HTML**, **CSS**, **Vanilla JavaScript**, and **Python Flask**. Users fill out a profile form (Name, Bio, and Image URL), send the data to a Flask API endpoint using the JavaScript `fetch()` API, validate the input on the backend, and safely render a modern profile card from the server's JSON response.

---

## Features

- **Profile Input Form**: Collects **Name**, **Bio**, and **Image URL** with a **Generate Profile** button.
- **Live Bio Character Counter**: Displays `0 / 300` as you type and highlights when approaching or exceeding 300 characters.
- **Backend Validation (`/profile`)**:
  - Rejects empty **Name** or **Bio**.
  - Rejects **Bio** longer than 300 characters.
  - Requires **Image URL** to be non-empty and start with `https://`.
  - Returns clear JSON error messages with HTTP `400`.
- **Safe Card Rendering (XSS Prevention)**:
  - Builds the card using the JSON returned by Flask (never directly from form values).
  - Inserts user text with `.textContent` instead of `innerHTML`, so inputs like `<b>hi</b>` render literally as plain text.
- **Image Fallback Handling**: Displays the user's profile image via an `<img>` element and falls back gracefully to a built-in SVG avatar if an `https://` image fails to load.
- **Clear Status Feedback & Network Error Handling**: Shows distinct success and error banners and handles server/network failures inside `try / catch`.
- **Responsive Modern UI**: Two-column desktop layout that stacks cleanly on smaller screens.

---

## Technologies Used

- **HTML5** — Semantic page structure (`templates/index.html`)
- **CSS3** — Responsive grid layout, styling, and status states (`static/style.css`)
- **JavaScript (ES6+)** — Fetch API, DOM manipulation with `textContent`, live character counter, and network error handling (`static/script.js`)
- **Python 3 & Flask 3.1.0** — Backend server, route handling, and JSON validation (`app.py`)

---

## Project Structure

```text
UserProfileCardGenerator/
├── app.py
├── requirements.txt
├── README.md
├── screenshots/
│   ├── valid-submission.png
│   └── invalid-submission.png
├── static/
│   ├── script.js
│   └── style.css
└── templates/
    └── index.html
```

---

## Installation Steps

1. **Open a terminal** and navigate to the project folder:

   ```bash
   cd UserProfileCardGenerator
   ```

2. **Create a virtual environment** (recommended):

   - **Windows (PowerShell / Command Prompt):**
     ```bash
     python -m venv .venv
     .venv\Scripts\activate
     ```
   - **macOS / Linux:**
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

3. **Install dependencies** from `requirements.txt`:

   ```bash
   pip install -r requirements.txt
   ```

---

## How to Run the Application

1. Make sure your virtual environment is active, then start the Flask server:

   ```bash
   python app.py
   ```

2. Open your web browser and visit:

   ```text
   http://127.0.0.1:5000
   ```

3. Fill in **Name**, **Bio**, and an **`https://` Image URL**, then click **Generate Profile**.

---

## API Endpoint Details

### `GET /`

Serves the main HTML page (`templates/index.html`).

### `POST /profile`

Validates a JSON payload containing the user's profile data.

#### Request Headers

```http
Content-Type: application/json
```

#### Request Body

```json
{
  "name": "Alex Rivera",
  "bio": "Full-stack web developer and open-source enthusiast building clean, beginner-friendly tools.",
  "image_url": "https://avatars.githubusercontent.com/u/9919?v=4"
}
```

#### Validation Rules

1. Request body must be valid JSON.
2. `name` must be non-empty after trimming whitespace.
3. `bio` must be non-empty after trimming whitespace.
4. `bio` must be **300 characters or fewer**.
5. `image_url` must be non-empty and must start with `https://`.

#### Success Response (`200 OK`)

```json
{
  "message": "Profile generated successfully!",
  "profile": {
    "name": "Alex Rivera",
    "bio": "Full-stack web developer and open-source enthusiast building clean, beginner-friendly tools.",
    "image_url": "https://avatars.githubusercontent.com/u/9919?v=4"
  }
}
```

#### Error Response (`400 Bad Request`)

Examples of validation error responses:

```json
{
  "error": "Name is required."
}
```

```json
{
  "error": "Bio is required."
}
```

```json
{
  "error": "Bio must not exceed 300 characters (currently 305)."
}
```

```json
{
  "error": "Image URL must start with https://."
}
```

---

## Screenshots

### Valid Submission

Submitting a valid name, bio, and `https://` image URL returns HTTP `200`, shows a green success banner, and renders the profile card from the JSON response.

![Valid profile submission](screenshots/valid-submission.png)

### Invalid Submission

Submitting an image URL that does not start with `https://` (such as `http://example.com/avatar.jpg`) returns HTTP `400` and displays a clear red error message without generating a card.

![Invalid profile submission](screenshots/invalid-submission.png)

---

## Beginner-Friendly File Guide

- **`app.py`**: Runs the Flask web server. `/` renders `index.html`, and `/profile` accepts `POST` JSON requests, checks each rule, and returns JSON with status `200` (valid) or `400` (invalid).
- **`requirements.txt`**: Lists the Python package (`Flask==3.1.0`) needed so anyone can install dependencies with a single command.
- **`templates/index.html`**: Defines the page layout, form inputs (`nameInput`, `bioInput`, `imageUrlInput`), character counter, status banner, and card preview container.
- **`static/style.css`**: Styles the layout, form controls, character counter states, success/error banners, and responsive two-column grid.
- **`static/script.js`**: Updates the bio character counter, sends the form data via `fetch("/profile", { method: "POST", ... })`, handles network or server errors, and safely builds the profile card from `data.profile` using `document.createElement` and `textContent`.
