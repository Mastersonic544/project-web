# Public Police Project

## Overview

This project implements a web application called "Public Police" that allows users to report minor infractions and administrators to manage these reports. The application features user authentication, theme switching (light/dark mode), form validation, and dynamic content loading.

## Features

- **User Authentication:** Secure login and registration for users and administrators.
- **Infraction Reporting:** Users can submit detailed reports of minor infractions with supporting evidence.
- **Admin Panel:** Administrators can view, filter, search, approve, and reject infraction reports.
- **Theme Switching:** Toggle between light and dark modes for improved user experience.
- **Responsive Design:** Optimized for various screen sizes using media queries.
- **Client-side Storage:** Utilizes `localStorage` for user sessions and data persistence.
- **Form Validation:** Client-side validation for input fields.

## Installation

To set up and run this project locally, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone <repository_url>
    cd "project web"
    ```

2.  **Quick Start (Recommended):**
    The easiest way to run this project is using Node.js with `http-server`:

    ```bash
    npm install -g http-server
    http-server -p 8000
    ```

    Then open your browser and navigate to `http://localhost:8000/index.html`

3.  **Alternative Server Options:**
    You can use a simple Python HTTP server or a Node.js-based server.

    - **Python:**
      If you have Python installed, navigate to the project root directory (`d:\project web`) in your terminal and run:

      ```bash
      python -m http.server 8000
      ```

      **Note on Windows:** If `python` is not recognized, try one of the following:

      - Use `python3` if you have Python 3 installed
      - Check if Python is in your PATH by running `python --version`
      - If Python is not installed, download it from https://www.python.org/downloads/
      - During Python installation, make sure to check "Add Python to PATH"

      Then, open your browser and go to `http://localhost:8000/index.html`.

    - **Node.js (using `http-server`):**
      If you have Node.js installed, you can install `http-server` globally:
      ```bash
      npm install -g http-server
      ```
      Navigate to the project root directory (`d:\project web`) in your terminal and run:
      ```bash
      http-server
      ```
      Then, open your browser and go to `http://localhost:8000/index.html` (or the address provided by `http-server`).

## Usage

- **Home Page (`index.html`):** Provides an overview of the project, how it works, and an FAQ section.
- **Login/Register (`login.html`):** Users can create new accounts or log in to existing ones.
- **User Report (`user-report.html`):** Authenticated users can submit new infraction reports.
- **Settings (`settings.html`):** Authenticated users can view their personal history and manage settings.
- **Admin Panel (`admin-panel.html`):** Accessible only to administrators, this panel allows managing all submitted infraction reports.

## File Structure

```
project web/
├── INSTRUCTIONS.md
├── admin-panel.html
├── css/
│   └── styles.css
├── data/
│   ├── crimes.json
│   └── users.json
├── index.html
├── js/
│   ├── admin.js
│   ├── router.js
│   ├── storage.js
│   ├── theme.js
│   └── validation.js
├── login.html
├── media/
├── settings.html
├── uploads/
└── user-report.html
```

- `INSTRUCTIONS.md`: Project instructions and guidelines.
- `admin-panel.html`: HTML structure for the administrator dashboard.
- `css/styles.css`: Global styles for the application, including theme definitions and responsive design.
- `data/`: Contains JSON files for initial crime and user data.
- `index.html`: The main landing page of the application.
- `js/`: Contains all JavaScript modules.
  - `admin.js`: Handles administrator-specific functionalities like managing crime reports.
  - `router.js`: Manages client-side routing and user authentication/authorization.
  - `storage.js`: Provides utilities for interacting with `localStorage`.
  - `theme.js`: Manages theme switching logic.
  - `validation.js`: Provides functions for form input validation.
- `login.html`: HTML for user login and registration.
- `media/`: Directory for media assets (e.g., video, audio).
- `settings.html`: HTML for user settings and personal report history.
- `uploads/`: Placeholder for user-uploaded content (not actively used in client-side demo).
- `user-report.html`: HTML for users to submit infraction reports.
