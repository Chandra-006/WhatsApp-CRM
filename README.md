# WhatsApp CRM System

A modern, full-stack CRM application for managing WhatsApp business communications, customer relationships, and automated messaging campaigns.

## 🚀 Features

- **User Authentication**: Secure registration and login system with JWT tokens
- **Onboarding Flow**: Complete 4-step business setup process with OTP verification
- **Dashboard**: Comprehensive overview with navigation to all modules
- **Contact Management**: Full CRUD operations, search, tagging, and contact lists
- **Message Templates**: Complete template management with live preview, categories, and variable support
- **Automated Sequences**: Advanced 4-step sequence builder with template selection, recipient management, and scheduling
- **Inbox Management**: Real-time conversation management with message threads, search, and filters
- **WhatsApp Integration**: Mock WhatsApp Business API integration (ready for real API)
- **Modern UI**: Beautiful, responsive interface built with Tailwind CSS and React

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Notification system

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing (future implementation)
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
whatsapp-crm/
├── client/                          # Frontend React application
│   ├── public/
│   ├── src/
│   │   ├── api/                     # API service functions
│   │   │   ├── auth.js             # Authentication API calls
│   │   │   └── onboarding.js       # Onboarding API calls
│   │   ├── components/             # Reusable React components
│   │   │   ├── layout/             # Layout components
│   │   │   └── ui/                 # UI components
│   │   ├── context/                # React context providers
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── pages/                  # Page components
│   │   │   ├── auth/               # Login/Register pages
│   │   │   ├── contacts/           # Contact management pages
│   │   │   ├── dashboard/          # Dashboard page
│   │   │   ├── inbox/              # Inbox management pages
│   │   │   ├── onboarding/         # Onboarding flow pages
│   │   │   ├── sequences/          # Sequence management pages
│   │   │   ├── templates/          # Template management pages
│   │   │   └── whatsapp/           # WhatsApp integration pages
│   │   ├── utils/                  # Utility functions
│   │   ├── App.jsx                 # Main application component
│   │   ├── main.jsx                # Application entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   ├── tailwind.config.js          # Tailwind configuration
│   └── vite.config.js              # Vite configuration
├── server/                          # Backend Node.js application
│   ├── src/
│   │   ├── controllers/            # Business logic controllers
│   │   ├── middleware/             # Express middleware
│   │   │   └── auth.js             # JWT authentication middleware
│   │   ├── models/                 # MongoDB data models
│   │   │   ├── User.js             # User model
│   │   │   ├── Contact.js          # Contact model
│   │   │   ├── Message.js          # Message model
│   │   │   ├── Sequence.js         # Sequence model
│   │   │   └── Template.js         # Template model
│   │   ├── routes/                 # API route handlers
│   │   │   ├── auth.js             # Authentication routes
│   │   │   ├── onboarding.js       # Onboarding routes
│   │   │   ├── contacts.js         # Contact management routes
│   │   │   ├── inbox.js            # Inbox routes
│   │   │   ├── sequences.js        # Sequence routes
│   │   │   ├── templates.js        # Template routes
│   │   │   └── whatsapp.js         # WhatsApp integration routes
│   │   ├── utils/                  # Utility functions
│   │   └── index.js                # Server entry point
│   └── package.json
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or cloud instance)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd whatsapp-crm
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**

   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/whatsapp-crm
   JWT_SECRET=your-super-secret-jwt-key
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system.

### Running the Application

1. **Start both frontend and backend simultaneously**
   ```bash
   npm run dev
   ```
   This will start:
   - Backend server on http://localhost:5000
   - Frontend application on http://localhost:5173 (or next available port)

2. **Or run them separately:**

   **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   Server will run on http://localhost:5000

   **Start the frontend application** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```
   Application will run on http://localhost:5173 (or next available port)

3. **Open your browser**
   Navigate to the frontend URL to use the application

### Testing the Application

1. **Register a new account** or use existing credentials
2. **Complete the onboarding flow** (use OTP: `123456`)
3. **Explore all features**:
   - Create and manage message templates
   - Build automated sequences with the 4-step wizard
   - Add and organize contacts
   - Manage conversations in the inbox
4. **All data is persisted** in the local MongoDB database

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Onboarding
- `POST /api/onboarding/business-details` - Save business details
- `POST /api/onboarding/industry` - Save industry information
- `POST /api/onboarding/objectives` - Save business objectives
- `POST /api/onboarding/send-otp` - Send OTP to WhatsApp number
- `POST /api/onboarding/verify-otp` - Verify OTP code

### Contacts
- `GET /api/contacts` - Get all contacts
- `POST /api/contacts` - Create new contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

### Templates
- `GET /api/templates` - Get all message templates
- `POST /api/templates` - Create new template
- `PUT /api/templates/:id` - Update template
- `DELETE /api/templates/:id` - Delete template

### Sequences
- `GET /api/sequences` - Get all sequences
- `POST /api/sequences` - Create new sequence
- `PUT /api/sequences/:id` - Update sequence
- `DELETE /api/sequences/:id` - Delete sequence

### Inbox
- `GET /api/inbox` - Get all conversations
- `POST /api/inbox` - Send new message
- `PUT /api/inbox/:id` - Update message status

## 🔧 Development

### Available Scripts

#### Client
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

#### Server
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Code Style

- **Frontend**: Modern React with hooks, functional components
- **Backend**: Express.js with async/await patterns
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS utility classes

## 🔒 Security Features

- JWT-based authentication
- Password hashing (to be implemented)
- CORS protection
- Input validation
- Secure API endpoints

## 🚧 Current Status

### ✅ Completed Features
- **User Authentication**: Complete JWT-based registration and login system
- **Onboarding Flow**: Full 4-step business setup with OTP verification
- **Dashboard**: Comprehensive overview with module navigation
- **Contact Management**: Full CRUD operations, search, tagging, and contact lists
- **Message Templates**: Complete template management with live preview, categories, and variable support
- **Automated Sequences**: Advanced 4-step sequence builder (Basic Info → Templates → Recipients → Schedule)
- **Inbox Management**: Real-time conversation management with message threads, search, and filters
- **Modern UI**: Responsive interface with Tailwind CSS and React components
- **Database Models**: Complete MongoDB schemas for all entities
- **API Endpoints**: Full REST API with authentication and business logic
- **Mock Data**: Comprehensive mock data for all features (ready for real WhatsApp API integration)

### 🔄 Ready for Integration
- **WhatsApp Business API**: Mock implementation ready for real API integration
- **Real-time Messaging**: WebSocket-ready architecture for live messaging
- **Campaign Automation**: Sequence execution logic ready for production

### 📋 Future Enhancements
- Multi-user support and role-based permissions
- Advanced analytics and reporting dashboard
- Message scheduling and bulk operations
- Customer segmentation and targeting
- Performance optimization and caching
- Production deployment configurations

## 🎯 Key Features Implemented

### 📝 Message Templates
- **Full CRUD Operations**: Create, read, update, and delete message templates
- **Live Preview**: Real-time preview of templates with variable substitution
- **Categories**: Template categorization (MARKETING, UTILITY)
- **Variable Support**: Dynamic content with `{variable}` syntax
- **Form Validation**: Comprehensive validation for template creation and editing

### 🔄 Automated Sequences
- **4-Step Wizard**: Intuitive step-by-step sequence creation
  - **Step 1**: Basic information and sequence settings
  - **Step 2**: Template selection and delay configuration
  - **Step 3**: Recipient management (contact lists or manual)
  - **Step 4**: Scheduling options (immediate or custom date/time)
- **Template Integration**: Link multiple templates with custom delays
- **Recipient Management**: Support for contact lists and manual recipient entry
- **Scheduling**: Flexible scheduling with timezone support

### 👥 Contact Management
- **Contact CRUD**: Complete contact database management
- **Search & Filter**: Real-time search across names, numbers, and emails
- **Tagging System**: Custom tags for contact organization
- **Contact Lists**: Group contacts into manageable lists
- **Import/Export**: Ready for bulk contact operations

### 💬 Inbox Management
- **Conversation Threads**: Organized message threads with contact details
- **Real-time Simulation**: Mock real-time messaging with status indicators
- **Search & Filters**: Advanced filtering (all, unread, archived conversations)
- **Message Status**: Delivery status tracking (sending, sent, delivered, read)
- **Archive System**: Conversation archiving and unarchiving functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support or questions, please open an issue in the repository or contact the development team.

---

**Note**: This is a fully functional WhatsApp CRM system with complete frontend and backend implementation. All major features are working with mock data. Use OTP code `123456` for testing the verification process. Ready for real WhatsApp Business API integration.</content>
<parameter name="filePath">README.md