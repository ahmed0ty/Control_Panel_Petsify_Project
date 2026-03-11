# Petsify Admin Panel

This is a modern React-based administration dashboard for managing Petsify users.

## Features
- **Secure Admin Login**: Only users with the `admin` role can access.
- **User Directory**: View all registered users (Parents, Sitters, Clinics, Sellers).
- **Status Management**: Activate or Deactivate users with a single click (toggles `isActive` status).
- **Search & Filter**: Quickly find users by name, email, or role.
- **Premium UI**: Built with React, Tailwind CSS v4, Framer Motion, and Lucide Icons.

## Setup Instructions

1. **Navigate to the admin-panel directory**:
   ```bash
   cd admin-panel
   ```

2. **Install Dependencies** (if not already done):
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Production Build**:
   ```bash
   npm run build
   ```

## Configuration
- The panel connects to the backend at `http://localhost:8000/api/v1`.
- Ensure the backend is running and `CORS` is enabled (already configured in `server.js`).

## Tech Stack
- **React 19**
- **Tailwind CSS v4**
- **Vite 7**
- **Axios** (API requests)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)
