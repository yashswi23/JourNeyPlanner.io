# Journey Planner Frontend

A beautiful, modern React frontend for the Journey Planner microservices application.

## Features

- 🔐 User authentication (Login/Register)
- ✈️ Create, read, and delete journeys
- 🔍 Search journeys by source/destination
- 🚀 Filter by travel mode (Flight, Train, Car, Bus, Ship)
- 📱 Fully responsive design
- ⚡ Fast and smooth user experience
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons

## Setup & Installation

### Prerequisites
- Node.js 16+ installed
- NPM or Yarn package manager

### Installation Steps

```bash
# Navigate to the frontend directory
cd journey-planner-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## API Configuration

The frontend is configured to connect to the backend services:
- User Service: `http://localhost:8081/users`
- Journey Service: `http://localhost:8082/journeys`

Make sure the backend services are running before starting the frontend.

## File Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── AuthForm.jsx
│   ├── AddJourneyModal.jsx
│   └── JourneyCard.jsx
├── pages/           # Page components
│   ├── AuthPage.jsx
│   └── Dashboard.jsx
├── services/        # API services
│   └── api.js
├── styles/          # Global styles
│   └── index.css
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Add Journey**: Click "Add Journey" button to plan a new trip
3. **View Journeys**: See all your journeys in the dashboard
4. **Search**: Use the search bar to find journeys
5. **Filter**: Filter journeys by travel mode
6. **Delete**: Remove journeys you no longer need

## Environment Variables

No environment variables are required. The API base URL is configured in `src/services/api.js`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial use.
