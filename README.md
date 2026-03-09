# MedFlow AI Clinic - Enhanced Healthcare Management System

A modern, dark-themed healthcare management system with advanced booking capabilities, doctor availability tracking, and intelligent waitlist management.

## 🌟 Features

### 🎨 **Enhanced UI/UX**
- **Dark Theme** - Professional dark color scheme with glass morphism effects
- **Responsive Design** - Works seamlessly on all devices
- **Modern Components** - Built with Tailwind CSS and shadcn/ui
- **Smooth Animations** - Framer motion powered transitions

### 👨‍⚕️ **Doctor Management**
- **Enhanced Doctor Listings** - Comprehensive profiles with specializations
- **Advanced Search** - Filter by specialty, location, or name
- **Doctor Ratings** - Patient reviews and ratings system
- **Experience Tracking** - Years of practice and patient count

### 📅 **Smart Booking System**
- **Interactive Calendar** - Visual date and time selection
- **Real-time Availability** - Check doctor availability instantly
- **Time Slot Selection** - 30-minute interval booking
- **Availability Indicators** - Visual feedback for available/busy slots

### ⏳ **Intelligent Waitlist**
- **Automatic Waitlist** - Add to waitlist when doctor is unavailable
- **Priority Scoring** - Smart algorithm based on urgency and wait time
- **Status Tracking** - Real-time waitlist status updates
- **Notifications** - Alert system for slot availability

### 📊 **Dashboard Features**
- **Patient Dashboard** - Overview with stats and quick actions
- **Appointment Management** - View, schedule, and cancel appointments
- **Multi-tab Navigation** - Organized interface with tabs
- **Analytics Display** - Appointment statistics and trends

## 🚀 Technologies Used

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations and transitions
- **Zustand** - State management
- **shadcn/ui** - Component library

### Backend
- **FastAPI** - Python web framework
- **MongoDB** - Database with Motor driver
- **Pydantic** - Data validation
- **JWT** - Authentication

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- Python 3.8+
- MongoDB

### Frontend Setup
```bash
cd new-repo-vit-
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## 🔐 Login Credentials

### Patient Login
- **Email**: `david.williams@mail.com`
- **Email**: `emily.smith@mail.com`
- **Password**: Any password (system validates email only)

### Quick Access
- Click "Sign in as Admin" button on login page

## 🌐 Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/docs
- **API Health**: http://localhost:8000/health

## 📱 How to Use

### 1. **Book an Appointment**
1. Login to the patient dashboard
2. Navigate to "Find Doctors" tab
3. Browse and filter doctors
4. Click "Book Now" on desired doctor
5. Select date and time from calendar
6. Check availability
7. Book appointment or join waitlist

### 2. **View Appointments**
1. Go to "Appointments" tab
2. View upcoming and past appointments
3. Cancel if needed

### 3. **Check Doctor Availability**
1. Navigate to "Availability" tab
2. Select doctor from dropdown
3. View calendar with availability indicators
4. Click on available dates to see time slots

## 🎯 Key Features Demonstration

### Enhanced Booking Flow
- **Time Selection**: Interactive calendar with 30-day view
- **Availability Check**: Real-time doctor availability verification
- **Waitlist Integration**: Automatic waitlist addition when unavailable
- **Visual Feedback**: Clear indicators for booking status

### Doctor Profiles
- **Comprehensive Info**: Name, specialty, rating, experience
- **Contact Details**: Phone, email, location
- **Availability Schedule**: Working hours and days
- **Patient Reviews**: Ratings and feedback

### Smart Waitlist
- **Priority Algorithm**: Urgency and wait-time based scoring
- **Status Tracking**: Real-time position updates
- **Notification System**: Alerts for available slots
- **Automatic Booking**: When slots become available

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by healthcare management needs
- Enhanced with user-centric design principles

---

**MedFlow AI Clinic** - Transforming healthcare management with intelligent booking and waitlist systems.
