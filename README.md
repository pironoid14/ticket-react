# TicketApp - React

A simple ticket management application built with React and Vite. This app allows users to manage issues across teams, including creating, editing, and deleting tickets, with simulated authentication.

## Features

- **User Authentication**: Simulated login and signup with localStorage persistence.
- **Dashboard**: Overview of ticket statistics (total, open, resolved).
- **Ticket Management**: Create, read, update, and delete tickets.
- **Responsive Design**: Accessible UI with semantic HTML and focus states.
- **Offline-Friendly**: All data stored in browser localStorage for demo purposes.

## Tech Stack

- **React** 18.2.0 - UI library
- **Vite** - Build tool and dev server
- **CSS** - Custom styles for responsive layout

## Installation

1. Clone or download the project.
2. Navigate to the project directory.
3. Install dependencies:

   ```bash
   npm install
   ```

## Usage

### Development

Run the development server:

```bash
npm run dev
```

Open your browser to `http://localhost:5173` (or the port shown in the terminal).

### Build

Build for production:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

The preview will run on port 5173 by default.

## Navigation

- **Home (/)**: Landing page with app overview.
- **Login (/auth/login)**: User authentication.
- **Signup (/auth/signup)**: Account creation (same as login for demo).
- **Dashboard (/dashboard)**: Ticket statistics and logout.
- **Tickets (/tickets)**: CRUD operations for tickets.

## Data Persistence

- **Authentication**: Stored in `localStorage` under `ticketapp_session`.
- **Tickets**: Stored in `localStorage` under `ticketapp_tickets`.

## Test Credentials

- Email: `test@example.com`
- Password: `password`

## Ticket Statuses

- `open`
- `in_progress`
- `closed`

## Notes

- This is a demo application for showcasing React and routing concepts.
- Authentication is simulated and not secure for production use.
- Data is persisted only in the browser and will be lost on clearing localStorage.
- The app uses hash-based routing for simplicity.
