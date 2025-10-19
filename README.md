# Women Safety Alert System

A comprehensive full-stack emergency alert system built with React, Convex, and modern web technologies. This system provides quick access to emergency services with real-time location tracking and alert management.

## 🚨 Features

### Frontend (React + Vite + Tailwind CSS)
- **Beautiful Pink/White Theme**: Emergency-focused design with intuitive UI
- **Persistent Authentication**: Users stay logged in until manual logout
- **SOS Alert Form**: Quick emergency form with auto-location detection
- **Real-time Dashboard**: Live monitoring of all alerts with auto-refresh
- **GPS Location Detection**: Automatic location detection using browser geolocation
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Backend (Convex)
- **Real-time Database**: Instant updates across all connected clients
- **Secure Authentication**: Built-in user authentication system
- **Alert Management**: Store and retrieve emergency alerts
- **Status Tracking**: Track alert status (pending, acknowledged, resolved)

### Key Components
- **Navbar**: Navigation between Home and Dashboard
- **HeroBanner**: Emergency-focused hero section
- **SOSForm**: Emergency alert submission form
- **Dashboard**: Real-time alert monitoring and management
- **Footer**: Emergency contact information and safety tips

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone and Setup**
   ```bash
   # The project is already set up in your current directory
   cd /home/project
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - No additional environment variables needed
   - Convex handles authentication and database automatically

4. **Deploy and Run**
   ```bash
   npm run dev
   ```

## 📱 Usage

### For Emergency Users
1. **Sign Up/Login**: Create an account or sign in
2. **Send SOS Alert**: 
   - Fill in your name and phone number
   - Click "Detect Location" for automatic GPS coordinates
   - Add optional message describing the situation
   - Click "SEND SOS ALERT" button
3. **Confirmation**: Receive immediate confirmation that alert was sent

### For Emergency Responders/Administrators
1. **Access Dashboard**: Navigate to Dashboard tab
2. **Monitor Alerts**: View all incoming alerts in real-time
3. **Update Status**: Mark alerts as acknowledged or resolved
4. **Contact**: Click phone numbers to call directly
5. **Location**: Click location links to view on Google Maps

## 🔧 Technical Architecture

### Frontend Stack
- **React 19**: Modern React with hooks and functional components
- **Vite**: Fast development server and build tool
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe development

### Backend Stack
- **Convex**: Real-time database and backend functions
- **Convex Auth**: Built-in authentication system
- **Real-time Subscriptions**: Automatic UI updates

### Database Schema
```typescript
alerts: {
  name: string,           // User's full name
  phone: string,          // Contact phone number
  location: string,       // Location description
  message?: string,       // Optional emergency message
  latitude?: number,      // GPS latitude
  longitude?: number,     // GPS longitude
  status: string,         // "pending" | "acknowledged" | "resolved"
  _creationTime: number   // Automatic timestamp
}
```

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Convex Deployment
The system automatically deploys to Convex cloud infrastructure with:
- Real-time database
- Automatic scaling
- Built-in authentication
- Global CDN

## 🔒 Security Features

- **Secure Authentication**: Email/password authentication with session management
- **Data Privacy**: User data encrypted and stored securely
- **Access Control**: Only authenticated users can send/view alerts
- **Real-time Updates**: Secure WebSocket connections for live updates

## 📊 Dashboard Features

- **Real-time Monitoring**: Auto-refresh every 10 seconds
- **Alert Statistics**: Count of pending, acknowledged, and resolved alerts
- **Status Management**: Update alert status with one click
- **Contact Integration**: Direct phone calling from dashboard
- **Map Integration**: View alert locations on Google Maps
- **Time Tracking**: Precise timestamps for all alerts

## 🆘 Emergency Contacts

- **Police**: 100
- **Ambulance**: 108
- **Women Helpline**: 1091
- **Fire Service**: 101

## 🔮 Future Enhancements

- **SMS Notifications**: Twilio integration for SMS alerts
- **AI Analysis**: Intelligent threat assessment
- **Mobile App**: Native iOS/Android applications
- **Multi-language Support**: Localization for different regions
- **Advanced Analytics**: Reporting and trend analysis
- **Integration APIs**: Connect with local emergency services

## 📞 Support

For technical support or emergency system issues:
- Check the dashboard for system status
- Ensure location services are enabled
- For immediate emergencies, call local emergency numbers directly

## ⚠️ Important Notes

- **Emergency Use**: This system supplements but does not replace calling emergency services directly
- **Location Accuracy**: GPS accuracy depends on device and environmental conditions
- **Network Dependency**: Requires internet connection to function
- **Browser Compatibility**: Modern browsers required for geolocation features

---

**Your Safety is Our Priority** 🚨

This system is designed to provide quick access to emergency services when you need them most. Always call local emergency numbers (100, 108, 1091) for immediate assistance.
