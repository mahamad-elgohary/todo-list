# TODO List Page

## Features:
* **Task Management**
  * Add a task (prevent empty tasks, support pressing Enter)
  * Delete a task manually
  * Toggle completed status
  * Generate unique IDs for tasks

* **State & Persistence**
  * Render the UI dynamically from an array of objects
  * Save tasks to `localStorage`
  * Load tasks from `localStorage` on page refresh

* **Filtering**
  * All
  * Completed
  * Pending

* **Automated & Advanced Features**
  * Auto-delete tasks 5 seconds after completion
  * Auto-restart completion timeouts upon page reload
  * Ensure intermediate isolation and atomicity for asynchronous operations
