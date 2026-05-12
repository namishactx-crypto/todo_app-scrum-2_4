# Todo App — Architecture

## Overview

This is a client-side-only single-page application (SPA) built with vanilla HTML, CSS, and JavaScript. There is no backend, no database, and no build step. All task state lives in a JavaScript array in memory and is lost on page refresh.

## Layers

| Layer | File | Responsibility |
|---|---|---|
| Markup | `index.html` | Static shell: input, button, empty list container |
| Style | `style.css` | Layout, typography, animations |
| Logic | `app.js` | State management, DOM rendering, event wiring |

## Data Flow

1. User types in `#task-input` and clicks **Add** (or presses Enter).
2. `handleAdd()` reads the input value and calls `validateTask()`.
3. If valid, `addTask()` returns a new immutable array; the module-level `tasks` variable is replaced.
4. `renderTasks()` rebuilds the `<ul>` from the current `tasks` array.
5. On delete, the item's button handler calls `deleteTask()` with the task's unique `id`, replaces `tasks`, and calls `renderTasks()`.

## Pure Functions

The three exported functions are intentionally side-effect-free so they can be unit tested without a DOM:

- `validateTask(text)` — returns `boolean`
- `addTask(taskList, text)` — returns new array (does not mutate input)
- `deleteTask(taskList, id)` — returns new array (does not mutate input)

## Mermaid Diagram

```mermaid
flowchart TD
    User([User]) -->|types text| Input[#task-input]
    User -->|clicks Add / presses Enter| HandleAdd[handleAdd]
    Input --> HandleAdd
    HandleAdd -->|text| Validate[validateTask]
    Validate -->|invalid| ErrorMsg[Show error message]
    Validate -->|valid| AddFn[addTask]
    AddFn -->|new tasks array| State[(tasks: Task[])]
    State --> Render[renderTasks]
    Render -->|builds li elements| TaskList[#task-list ul]
    TaskList -->|click delete button| DeleteFn[deleteTask]
    DeleteFn -->|filtered tasks array| State
```
