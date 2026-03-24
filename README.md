# Healthcare SaaS Platform

A comprehensive B2B Healthcare SaaS application built with React, TypeScript, and modern web technologies.

## Features

### Core Features
- **Authentication**: Login functionality with Firebase Authentication (mock implementation)
- **Dashboard**: Overview with key metrics and recent activities
- **Analytics**: Data visualization with charts and insights
- **Patient Management**: Grid and List view for patient data
- **Notifications**: Service Worker implementation for push/local notifications

### Technical Features
- **State Management**: Zustand for efficient state management
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **Service Worker**: Offline support and push notifications
- **Modern UI**: Clean, professional healthcare interface

## Tech Stack

- **Frontend**: React 18, TypeScript
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Charts**: Recharts
- **Icons**: Lucide React
- **Service Worker**: Custom implementation
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd healthcare-saas
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Demo Credentials
- **Email**: admin@healthcare.com
- **Password**: admin123

## Project Structure

```
src/
├── components/          # Reusable components
│   └── Navbar.tsx
├── pages/              # Page components
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── AnalyticsPage.tsx
│   └── PatientDetailsPage.tsx
├── store/              # State management
│   ├── authStore.ts
│   └── patientStore.ts
├── services/           # External services
│   └── notificationService.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── App.tsx             # Main application component
```

## Key Features Demonstrated

### 1. Authentication
- Mock Firebase Authentication implementation
- Form validation and error handling
- Session management with Zustand

### 2. Patient Management
- Grid and List view toggle
- Search and filter functionality
- Responsive card/table layouts
- Status indicators and badges

### 3. Analytics Dashboard
- Interactive charts with Recharts
- Key performance metrics
- Data visualization components
- Responsive grid layouts

### 4. Service Worker & Notifications
- Offline caching strategy
- Push notification support
- Local notification triggers
- Background sync capabilities

### 5. State Management
- Zustand for global state
- Type-safe state updates
- Component state isolation
- Efficient re-renders

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- Real Firebase Authentication integration
- Real-time data synchronization
- Advanced filtering and sorting
- Patient profile pages
- Appointment scheduling
- Medical records management
- Role-based access control
- API integration for real data
- Advanced analytics and reporting
- Mobile app development
