# PostManger (Angular)

A modern Angular single-page application (SPA) for authentication + basic post management, with a settings/profile area.

## Features

- **Authentication**
  - Login / signup
  - **Access token + refresh token flow**
    - Requests include `Authorization: Bearer <token>` when available
    - On `401` (expired/missing token), the app calls the **refresh token** endpoint, saves the new access token, and retries the original request once
- **Protected routes**
  - Redirects unauthenticated users to the login page for protected pages (e.g. Settings)
  - Prevents accessing auth pages when already logged in
- **Posts**
  - Create post (FormData upload supported)
  - Posts feed section scaffolded
- **Profile / Settings**
  - Upload profile image (dialog-based)
  - Update user data
- **UI**
  - Light/Dark mode persisted in `localStorage`
  - Toast notifications

## Tech stack

- **Angular**: v21 (standalone components + `bootstrapApplication`)
- **Routing**: Angular Router (lazy `loadComponent`, route guards, view transitions)
- **State management**: **NgRx Signals** (`@ngrx/signals`)
- **HTTP**: Angular `HttpClient` + functional interceptor (`HttpInterceptorFn`)
- **Async**: RxJS
- **UI / Styling**
  - Tailwind CSS v4
  - Angular Material + CDK (Material 3 theming, dialogs, icons)
  - `@ngxpert/hot-toast` (toasts)
- **Tooling**
  - TypeScript
  - ESLint (angular-eslint + typescript-eslint) + Prettier
  - Vitest + JSDOM

## API endpoints (current)

The app is currently wired to a backend on `http://localhost:3000`:

- **Auth**
  - `POST /api/auth/login`
  - `POST /api/auth/register`
  - `GET /api/auth/refresh-token` (**refresh token**)
  - `GET /api/auth/getData`
  - `DELETE /api/auth/logout`
  - `PATCH /api/auth/edit`
  - `POST /api/auth/upload/profile`
- **Posts**
  - `POST /api/posts`

## Getting started

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run start
```

Lint:

```bash
npm run lint
```

Test:

```bash
npm run test
```

Build:

```bash
npm run build
```

# PostManger

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
