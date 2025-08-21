# Labour Connect Backend

## Setup Instructions

### 1. Install Python (3.8 or higher)
Make sure Python is installed on your system.

### 2. Create Virtual Environment
```bash
cd backend
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create Superuser (Admin)
```bash
python manage.py createsuperuser
```

### 6. Load Sample Data (Optional)
```bash
python manage.py loaddata sample_data.json
```

### 7. Run Development Server
```bash
python manage.py runserver
```

The backend will be running at `http://localhost:8000`

## API Endpoints

### Labour Endpoints
- `GET /api/labours/` - List all labours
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

## Admin Panel
Access the admin panel at `http://localhost:8000/admin/` with your superuser credentials.

## Query Parameters for Labour List
- `skill` - Filter by skill type
- `location` - Filter by location (contains)
- `available` - Filter by availability (true/false)

Example: `/api/labours/?skill=plumber&available=true`