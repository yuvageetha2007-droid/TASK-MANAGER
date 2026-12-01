# 🌿 TaskNest — Simple Task Manager (React.js)

A clean, beginner-friendly task management web app built with React.js.
No backend, no Redux — just React state + the browser's Local Storage.

## Features

- Add tasks with a title and description
- View all tasks in a simple dashboard
- Edit existing tasks
- Delete tasks
- Mark tasks as Completed or Pending
- Filter by All / Completed / Pending
- Tasks persist after refresh (Local Storage)
- Responsive, pastel-themed UI

## Folder Structure

```
task-manager/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskForm.js      # Add / edit task form
│   │   ├── TaskForm.css
│   │   ├── TaskList.js      # Renders the list of tasks
│   │   ├── TaskItem.js      # A single task card
│   │   ├── TaskItem.css
│   │   ├── FilterBar.js     # All / Pending / Completed buttons
│   │   └── FilterBar.css
│   ├── App.js               # Main app: state + Local Storage logic
│   ├── App.css
│   ├── index.js             # React entry point
│   └── index.css            # Global styles & color palette
├── package.json
└── README.md
```

## How to Run It

1. Make sure [Node.js](https://nodejs.org/) is installed on your computer.
2. Open a terminal in the `task-manager` folder.
3. Install the dependencies:
   ```
   npm install
   ```
4. Start the app:
   ```
   npm start
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works (for learning)

- **State**: All tasks are stored in a single `tasks` array using React's `useState` in `App.js`.
- **Local Storage**: A `useEffect` hook in `App.js` saves the `tasks` array to Local Storage every time it changes, and the initial `useState` reads it back when the app loads — so your tasks survive a page refresh.
- **Components**: `App.js` passes data and functions down as props to `TaskForm`, `TaskList`, `TaskItem`, and `FilterBar`. There's no Redux or global state library — just plain React props, which keeps the code easy to follow.
- **Editing**: Clicking "Edit" on a task sends that task's data back up to `App.js`, which passes it into `TaskForm` so the form fills in and switches to "Save Changes" mode.

Feel free to customize the colors in `src/index.css` (see the `:root` variables at the top) to make it your own!
