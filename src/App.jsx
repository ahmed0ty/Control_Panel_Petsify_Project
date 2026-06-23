import React, { useState, useEffect } from 'react';
import {
  Users,
  UserCheck,
  UserX,
  Search,
  LogOut,
  Unlock,
  Lock,
  RefreshCw,
  LayoutDashboard,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { login, getAllUsers, updateUserStatus } from './api';
import UserDetails from './components/UserDetails';

const App = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('adminToken'));
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  // Login Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchUsers();
    }
  }, [isAuthenticated]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getAllUsers();
      if (res.data.status === 'success') {
        setUsers(res.data.data);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const res = await login({ email, password });
      if (res.data.status === 'success' && res.data.userDetails.role === 'admin') {
        localStorage.setItem('adminToken', res.data.token);
        localStorage.setItem('adminUser', JSON.stringify(res.data.userDetails));
        setIsAuthenticated(true);
      } else {
        setError('Unauthorized: Only admins can access this panel');
      }
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setIsAuthenticated(false);
    setUsers([]);
  };

  const toggleUserStatus = async (user) => {
    if (user.role === 'admin') return;
    try {
      const newStatus = user.isActive === 1 ? 0 : 1;
      const res = await updateUserStatus(user.id, { isActive: newStatus });
      if (res.data.status === 'success') {
        fetchUsers(); // Refresh list
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update user status');
    }
  };

  const filteredUsers = users.filter(user =>
    user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    // ... (Login form remains here or could be a separate component too, but keeping it simple for now)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card max-w-md w-full"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg mb-4">
              <Unlock className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Admin Portal</h1>
            <p className="text-gray-500 mt-2">Sign in to manage users</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                placeholder="admin@petsify.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 bg-red-50 text-red-600 rounded-xl text-sm text-center"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-4 flex items-center justify-center space-x-2"
            >
              {loading ? <RefreshCw className="animate-spin" /> : <span>Sign In</span>}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={
        <Dashboard
          fetchUsers={fetchUsers}
          loading={loading}
          handleLogout={handleLogout}
          users={users}
          filteredUsers={filteredUsers}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          toggleUserStatus={toggleUserStatus}
        />
      } />
      <Route path="/user/:id" element={<UserDetails />} />
    </Routes>
  );
};

const Dashboard = ({ fetchUsers, loading, handleLogout, users, filteredUsers, searchTerm, setSearchTerm, toggleUserStatus }) => {
  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Sidebar / Topbar */}
      <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <LayoutDashboard className="text-white w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Petsify Admin</h2>
            <p className="text-xs text-secondary font-semibold uppercase tracking-wider">Management Console</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={fetchUsers}
            disabled={loading}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <RefreshCw className={`w-5 h-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl hover:bg-red-100 transition-colors font-medium border border-red-100"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card border-l-4 border-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Users</p>
                <h3 className="text-2xl font-bold mt-1">{users.length}</h3>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl">
                <Users className="text-primary w-6 h-6" />
              </div>
            </div>
          </div>
          <div className="card border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Active Accounts</p>
                <h3 className="text-2xl font-bold mt-1">
                  {users.filter(u => u.isActive === 1).length}
                </h3>
              </div>
              <div className="p-3 bg-green-50 rounded-xl">
                <UserCheck className="text-green-500 w-6 h-6" />
              </div>
            </div>
          </div>
          <div className="card border-l-4 border-red-400">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Pending/Disabled</p>
                <h3 className="text-2xl font-bold mt-1">
                  {users.filter(u => u.isActive === 0).length}
                </h3>
              </div>
              <div className="p-3 bg-red-50 rounded-xl">
                <UserX className="text-red-400 w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* User Table Section */}
        <div className="card p-0 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-xl font-bold">User Directory</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search users..."
                className="pl-10 pr-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 transition-all w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <AnimatePresence mode='popLayout'>
                  {filteredUsers.map((user) => (
                    <motion.tr
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={user.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <Link to={`/user/${user.id}`} className="flex items-center space-x-3 group cursor-pointer">
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm group-hover:ring-2 group-hover:ring-primary/50 transition-all">
                            {user.picture ? (
  <img
    src={user.picture.startsWith("http") ? user.picture : `https://petsify-project.onrender.com/uploads/user/${user.picture}`}
    alt=""
    className="w-full h-full object-cover"
    onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
  />
) : (
  <Users className="text-primary w-5 h-5" />
)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 group-hover:text-primary transition-colors">{user.fullName}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20 capitalize">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${user.isActive === 1
                          ? 'bg-green-50 text-green-600 border-green-100'
                          : 'bg-red-50 text-red-400 border-red-100'
                          }`}>
                          {user.isActive === 1 ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <Link
                            to={`/user/${user.id}`}
                            className="p-2 bg-primary/10 text-primary rounded-xl hover:bg-primary hover:text-white transition-all duration-300"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => toggleUserStatus(user)}
                            disabled={user.role === 'admin'}
                            className={`p-2 rounded-xl transition-all duration-300 ${user.role === 'admin'
                              ? 'opacity-20 cursor-not-allowed grayscale'
                              : user.isActive === 1
                                ? 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white'
                                : 'bg-green-50 text-green-600 hover:bg-green-600 hover:text-white'
                              }`}
                            title={user.role === 'admin' ? 'Admin status cannot be changed' : (user.isActive === 1 ? 'Deactivate User' : 'Activate User')}
                          >
                            {user.isActive === 1 ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                      No users found matching your criteria
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <footer className="text-center py-8 text-gray-400 text-sm">
        &copy; 2026 Petsify Administration System. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
