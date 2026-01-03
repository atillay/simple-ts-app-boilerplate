# Simple TS app boilerplate

The goal of this boilerplate is to show coding skill with minimal tools, no framework, and no dependency injection solution.

With this structure it should be easy to understand the code as it does not require specific framework knowledge and use the most basic tools.

For now there is no testing tool implemented.

You can use the `requests.http` file with VS Code request extension to send http requests.

It's composed of :

- Backend (API) :
  - NodeJS with Express
  - SQLite database
- Frontend (Website) :
  - React app with ViteJS as builder

To run it :

- `npm run install:all`
- `npm run init-db`
- `npm start`
