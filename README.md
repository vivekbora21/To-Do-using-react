# To-Do App

A simple and intuitive To-Do application built with React and Vite. This app allows users to manage their daily tasks efficiently with features like adding, editing, deleting, and marking tasks as completed.

## Features

- **Add Tasks**: Easily add new to-do items to your list
- **Edit Tasks**: Update existing tasks with new information
- **Delete Tasks**: Remove tasks that are no longer needed
- **Mark Complete**: Check off completed tasks with a single click
- **Duplicate Prevention**: Automatically prevents adding duplicate tasks
- **Responsive Design**: Clean, modern UI with gradient backgrounds and smooth transitions
- **Real-time Updates**: Instant updates to the task list without page refresh

## Technologies Used

- **React 19**: Modern React with hooks for state management
- **Vite**: Fast build tool and development server
- **CSS3**: Custom styling with gradients, transitions, and responsive design
- **ESLint**: Code linting for better code quality

## Project Structure

```
to-do/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.css          # Main application styles
│   ├── App.jsx          # Main application component
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
└── eslint.config.js     # ESLint configuration
```

## How It Works

### Core Functionality

1. **State Management**: The app uses React's `useState` hook to manage the to-do list state
2. **Adding Tasks**: Users can input tasks in a text field and submit via a form
3. **Task Validation**: Prevents empty submissions and duplicate entries
4. **Task Operations**:
   - **Delete**: Removes tasks from the list
   - **Update**: Allows editing existing tasks through a prompt dialog
   - **Toggle Complete**: Clicking on a task toggles its completion status

### Component Structure

- **App Component**: Main component containing the form and task list
- **TodoListItems Component**: Individual task item with action buttons

### Styling

The app features a modern design with:
- Gradient background for the main container
- Card-style layout for the task list
- Hover effects and smooth transitions
- Visual feedback for completed tasks (strikethrough text)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd to-do
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code quality checks

## Usage

1. **Adding a Task**: Type your task in the input field and click "Add" or press Enter
2. **Completing a Task**: Click on any task to mark it as completed/incomplete
3. **Editing a Task**: Click the ✏️ icon next to a task to edit it
4. **Deleting a Task**: Click the × icon to remove a task from the list

## Development

This project uses:
- **Vite** for fast development and building
- **React 19** with modern hooks
- **ESLint** for code linting
- **CSS Modules** for scoped styling