# Labour Connect Application

A modern web application connecting customers with skilled labourers in their area. Built with Django REST Framework backend and React frontend.

## 🚀 Features

### Backend (Django REST API)
- **Models**: Labour, Customer, ChatMessage with comprehensive fields
- **API Endpoints**: Full CRUD operations for labours, customers, and chat
- **Real-time Chat**: Message exchange between customers and labourers
- **Admin Panel**: Easy management of all data
- **SQLite Database**: Simple setup for development

### Frontend (React Web App)
- **Phone Authentication**: OTP-based login simulation
- **Labour Discovery**: Search and filter available labourers
- **Real-time Chat**: Instant messaging with labourers
- **Profile Management**: Update personal information
- **Conversation History**: Track all chat conversations
- **Mobile-First Design**: Responsive UI optimized for mobile devices

## 📱 Screenshots

The application provides a mobile-first experience with:
- Modern login flow with OTP verification
- Clean labour listing with filtering options
- Real-time chat interface
- User profile management
- Conversation history

## 🛠 Setup Instructions

### Backend Setup (Django)

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

6. **Start development server**
   ```bash
   python manage.py runserver
   ```

   Backend will be available at `http://localhost:8000`

### Frontend Setup (React)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

   Frontend will be available at `http://localhost:5173`

## 🎯 Usage

1. **Access the application** at `http://localhost:5173`
2. **Login** using phone number (any number works in demo mode)
3. **Browse labourers** on the home screen
4. **Start chatting** by clicking "Chat Now" on any labour card
5. **Manage your profile** in the Profile section
6. **View conversation history** in the Chats section

## 📊 Admin Panel

Access the Django admin panel at `http://localhost:8000/admin/` to:
- Manage labours and customers
- View and moderate chat messages
- Monitor application usage

## 🔧 API Endpoints

### Labour Endpoints
- `GET /api/labours/` - List all labours (with filtering)
- `POST /api/labours/` - Create new labour
- `GET /api/labours/{id}/` - Get labour details
- `PUT /api/labours/{id}/` - Update labour
- `DELETE /api/labours/{id}/` - Delete labour

### Customer Endpoints
- `GET /api/customers/` - List all customers
- `POST /api/customers/` - Create new customer
- `GET /api/customers/{id}/` - Get customer details
- `PUT /api/customers/{id}/` - Update customer
- `DELETE /api/customers/{id}/` - Delete customer

### Chat Endpoints
- `GET /api/chat/?labour_id={id}&customer_id={id}` - Get messages between users
- `POST /api/chat/` - Send new message
- `GET /api/conversations/?user_type={type}&user_id={id}` - Get user conversations
- `POST /api/chat/read/` - Mark messages as read

## 🎨 Design Features

- **Apple-level Design**: Clean, modern interface with attention to detail
- **Responsive Layout**: Optimized for all screen sizes
- **Smooth Animations**: Subtle transitions and hover effects
- **Consistent UI**: Unified color scheme and typography
- **Mobile-First**: Touch-friendly interface design

## 🔒 Technical Notes

### Architecture
- **Backend**: Django REST Framework with SQLite
- **Frontend**: React with TypeScript and Tailwind CSS
- **State Management**: React hooks with local storage persistence
- **Real-time Updates**: Polling-based message updates

### Security Considerations
- CORS enabled for development
- Input validation on all forms
- SQL injection protection through Django ORM
- XSS protection through React's built-in sanitization

## 🚀 Deployment Considerations

For production deployment:
1. Update Django settings for production
2. Configure proper database (PostgreSQL recommended)
3. Set up proper authentication (JWT tokens)
4. Implement WebSocket connections for real-time chat
5. Add image upload functionality
6. Set up push notifications

## 📝 Sample Data

The backend includes sample data with:
- 6 labourers with different skills and locations
- 3 customers for testing
- Sample chat conversation between Alice Cooper and John Smith (plumber)

## 🎯 Comparison with Native Android

This web application provides equivalent functionality to a native Android app:

| Feature | Web App | Native Android |
|---------|---------|----------------|
| Phone Authentication | ✅ Simulated OTP | ✅ Firebase Auth |
| Real-time Chat | ✅ Polling-based | ✅ Firebase Realtime DB |
| Mobile UI | ✅ Responsive design | ✅ Native components |
| Offline Support | ❌ Requires internet | ✅ Can cache data |
| App Store Distribution | ❌ Web-based | ✅ Google Play Store |
| Push Notifications | ❌ Web notifications | ✅ FCM notifications |

The web application provides excellent mobile experience through responsive design and can be installed as a PWA for near-native feel.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.