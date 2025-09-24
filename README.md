# To-Do List App

A responsive React-based To-Do List application with date and time selection, edit/delete features, and a responsive design.

## Features
- Add, edit, and delete todos
- Mark todos as complete/incomplete
- Set a date and time for each todo (with calendar popover)
- Responsive layout for mobile and desktop
- Animated UI with smooth transitions


### Prerequisites
- Node.js (v16 or newer recommended) 
- npm (comes with Node.js)

### Installation
1. Clone this repository or download the source code.
2. Open a terminal in the project folder
3. Install dependencies:
   ```
   npm install
   ```

### Running the App (Development)
Start the development server:
```
npm run dev -- --host
```
- The `--host` flag allows you to access the app from your phone on the same Wi-Fi network.
- The terminal will show the local IP and port (e.g., http://192.168.1.5:5173).

Open the URL in your browser (on your computer or phone).

### Building for Production
To create an optimized production build:
```
npm run build
```
To preview the production build:
```
npm run preview
```

## Usage
- Type a todo and click **Add** or press **Enter**.
- Click the **edit** icon to modify a todo, then save or cancel.
- Click the **calendar** icon to set a date/time.
- Click the **delete** icon to remove a todo.


## Tech Stack
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-datepicker](https://reactdatepicker.com/)
- [date-fns](https://date-fns.org/)

## License
MIT
