<div align="center">

# Take Your Slot

**University Routine & Room Management System**

[![Live](https://img.shields.io/badge/Live-take--your--slot.web.app-0891B2?style=for-the-badge&logo=firebase&logoColor=white)](https://take-your-slot.web.app)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)]()
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)]()

A full-featured university scheduling platform with role-based dashboards, automatic timetable generation, QR-based room status, and augmented reality timetable views.

[Live Demo](https://take-your-slot.web.app) · [Report Bug](https://github.com/Mastura30/take-your-slot/issues) · [Request Feature](https://github.com/Mastura30/take-your-slot/issues)

</div>

---

## Screenshots

| Login | Admin Dashboard | Routine Builder |
|:---:|:---:|:---:|
| ![Login](https://via.placeholder.com/300x200/0891B2/fff?text=Login) | ![Dashboard](https://via.placeholder.com/300x200/0891B2/fff?text=Dashboard) | ![Routine](https://via.placeholder.com/300x200/0891B2/fff?text=Routine) |


---

## Features

### Admin Panel
| Feature | Description |
|---------|-------------|
| Dashboard | Overview of today's classes, rooms, teachers, and students |
| Routine Builder | Auto-generate weekly timetables with conflict detection |
| Room Management | Add/edit rooms with QR code generation for each room |
| Booking System | Approve/reject room booking requests from teachers |
| Teacher & Student Management | Full CRUD with CSV import/export |
| Course & Batch Management | Theory/lab courses with batch groups (G-1, G-2) |
| Analytics | Room utilization, teacher workload, booking trends |
| Free Room Finder | Find available rooms by time slot |

### Teacher Portal
| Feature | Description |
|---------|-------------|
| Dashboard | Today's schedule, upcoming classes, quick actions |
| My Routine | Weekly timetable with CSV/PDF export |
| Room Booking | Request rooms for exams, meetings, seminars |
| Room Status | Live room availability across campus |

### Student Portal
| Feature | Description |
|---------|-------------|
| Dashboard | Today's classes and attendance overview |
| My Routine | Personal timetable filtered by batch and lab group |
| Room Status | Real-time room availability |

### QR Room Status
- Scan QR codes posted on room doors to view **live room status**
- Displays current class, teacher, next up, and full day schedule
- Auto-refreshes every 60 seconds
- **No login required** — works for anyone with the QR code

### AR Timetable
- Augmented reality view of today's schedule with **camera background**
- **3D gyroscope-reactive cards** using Device Orientation API
- Live countdown timers, progress bars, and class status badges
- Works for both students and teachers

### Additional Features
- Dark mode support across all pages
- Fully mobile responsive design
- Real-time in-app notifications
- Email notifications via EmailJS
- Push notifications via Firebase Cloud Messaging
- Welcome video on first visit

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Firebase (Firestore, Authentication, Hosting) |
| **Icons** | Tabler Icons |
| **Fonts** | Inter (Google Fonts) |
| **QR Codes** | qrcode.js |
| **PDF Export** | jsPDF + autoTable |
| **Email** | EmailJS |

---

## Project Structure

```
take-your-slot/
│
├── admin/                    # Admin panel pages
│   ├── dashboard.html
│   ├── routine.html          # Routine builder & editor
│   ├── rooms.html            # Room management & QR generation
│   ├── teachers.html
│   ├── students.html
│   ├── courses.html
│   ├── batches.html
│   ├── bookings.html
│   ├── analytics.html
│   ├── free-rooms.html
│   ├── import.html
│   └── room-status.html
│
├── teacher/                  # Teacher portal
│   ├── dashboard.html
│   ├── routine.html
│   ├── book-room.html
│   └── room-status.html
│
├── student/                  # Student portal
│   ├── dashboard.html
│   ├── routine.html
│   └── room-status.html
│
├── qr/                       # QR room status (public)
│   └── index.html
│
├── ar/                       # Augmented reality views
│   ├── timetable.html
│   └── room.html
│
├── css/
│   └── style.css             # Global styles & theme variables
│
├── js/
│   ├── firebase-config.js    # Firebase config & Firestore rules
│   ├── utils.js              # Shared utilities & UI helpers
│   ├── routine-generator.js  # Auto-scheduling algorithm
│   ├── room-status.js        # Shared room status logic
│   └── icons.js              # Tabler Icons loader
│
├── take_your_slot.html       # Login page (entry point)
├── index.html                # Alias for login page
└── firebase.json             # Firebase Hosting config
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [Firebase CLI](https://firebase.google.com/docs/cli) (`npm install -g firebase-tools`)
- A [Firebase](https://firebase.google.com/) project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mastura30/take-your-slot.git
   cd take-your-slot
   ```

2. **Configure Firebase**
   - Create a project at [Firebase Console](https://console.firebase.google.com)
   - Enable **Authentication** → Email/Password and Anonymous sign-in
   - Create a **Firestore Database**
   - Copy your web app credentials into `js/firebase-config.js`

3. **Set Firestore security rules**
   - Copy the rules from the bottom of `js/firebase-config.js` into Firebase Console → Firestore → Rules → Publish

4. **Deploy**
   ```bash
   firebase login
   firebase deploy --only hosting
   ```

5. **Create admin account**
   - In Firebase Console → Authentication, create a user with email/password
   - In Firestore, create a document in the `users` collection:
     ```json
     {
       "uid": "<firebase-auth-uid>",
       "email": "admin@example.com",
       "name": "Admin",
       "role": "admin"
     }
     ```

---

## Usage

| Role | URL | Access |
|------|-----|--------|
| **Login** | [take-your-slot.web.app](https://take-your-slot.web.app) | All users |
| **Admin** | `/admin/dashboard.html` | Admin only |
| **Teacher** | `/teacher/dashboard.html` | Teachers |
| **Student** | `/student/dashboard.html` | Students |
| **QR Room Status** | `/qr/index.html?room=<id>` | Public (no login) |
| **AR Timetable** | `/ar/timetable.html` | Logged-in users |

---

## Contributing

Contributions are welcome! Please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is developed for academic purposes at the Department of Computer Science and Engineering.

---

<div align="center">

**[Take Your Slot](https://take-your-slot.web.app)** — Your day, perfectly scheduled.

</div>
