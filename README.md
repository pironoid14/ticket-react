# TicketApp — React (Static)

This is the React version of TicketApp implemented as a static HTML + React (CDN) app for quick testing.

Frameworks & libraries
- React 18 (UMD via unpkg)
- Babel (in-browser, development only)

Run
- Open `react/index.html` in your browser (double-click). For full functionality prefer running a static server (e.g., `npx http-server .` in the `react` folder).

Auth & data
- Authentication is simulated and stored in `localStorage` under `ticketapp_session`.
- Tickets are stored in `localStorage` under `ticketapp_tickets`.

Test credentials
- Email: `test@example.com`
- Password: `password`

Notes
- This is intentionally kept build-less for simplicity. Use the same UI and layout rules as the Vue/Twig versions.
