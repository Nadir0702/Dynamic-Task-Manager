# DynamicTaskManager

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.7.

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

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

# Dynamic Task Manager

A minimal, interview-friendly Angular app for managing tasks. It uses Angular standalone components and a simple `TaskService` that talks to a placeholder API (jsonplaceholder.typicode.com) for demo data.

Core ideas

- Simple task list UI with a presentational `TaskItem` component.
- `TaskService` provides `getTasks()`, `addTask(title)`, and `deleteTask(id)` (uses HttpClient).
- `Task` model is a strict TypeScript interface: `userId`, `id`, `title`, `completed`.

Quick start

1. Install dependencies:

```powershell
npm install
```

2. Run development server:

```powershell
npm start
```

Open http://localhost:4200/ in your browser. The app uses Angular v21 and the `ng serve` pipeline.

Useful scripts (in `package.json`)

- `npm start` — starts dev server
- `npm run build` — production build
- `npm test` — runs unit tests

Project structure (high level)

- `src/app/components/task-list` — parent page component (fetches tasks, add/delete wiring)
- `src/app/components/task-item` — presentational child for a single task
- `src/app/services/task.service.ts` — HTTP methods for tasks (get/add/delete)
- `src/app/models/task.model.ts` — exported `Task` interface

Notes for interviewers / next steps

- The UI intentionally keeps logic minimal; business rules belong in `TaskService` or a state store.
- Deletion and creation are stubbed through the service; you can implement optimistic updates, confirmation modals, or error handling as follow-ups.
- The project uses a small SCSS theme in `src/styles.scss` to keep styling consistent.

Troubleshooting

- If the dev server fails, ensure you have a compatible Node/npm installed and run `npm install` again.
- Network calls use `jsonplaceholder.typicode.com` for demo data — replace `TaskService.apiUrl` with a real API when ready.

License

- MIT-style / small demo project (no license file included)
