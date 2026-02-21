# React Counter Timer

A modern React application featuring a counter with timer functionality.

## Features

- **Start Timer**: Begin counting from zero
- **End Timer**: Stop the timer while preserving the count
- **Reset**: Reset counter and timer to initial state
- **Time Display**: Shows elapsed time in HH:MM:SS format
- **Status Indicator**: Visual feedback for timer state (Running, Ended, Idle)
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Project Structure

```
react-js-counter-latest/
├── src/
│   ├── App.jsx          # Main counter/timer component
│   ├── App.css          # Application styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies and scripts
└── .gitignore           # Git ignore rules
```

## Installation

1. Navigate to the project directory:
```bash
cd react-js-counter-latest
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`.

## Building for Production

Create an optimized build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## How to Use

1. **Start Timer**: Click the "Start Timer" button to begin counting
2. **End Timer**: Click the "End Timer" button to stop the counter
3. **Reset**: Click the "Reset" button to reset the counter and timer to zero

## Technologies Used

- **React 18**: JavaScript library for building user interfaces
- **Vite**: Fast build tool and development server
- **CSS3**: Modern styling with gradients and animations

## License

MIT
