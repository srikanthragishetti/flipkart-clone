import { useState } from 'react';
import { useApp } from '../context/useApp';

export default function Auth() {
  const [authView, setAuthView] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});

  const { users, setUsers, setIsAuthenticated, setCurrentUser, setCurrentPage } = useApp();

  const handleAuthSubmit = (e, type) => {
    e.preventDefault();
    setErrors({});

    if (type === 'register') {
      if (!authForm.name.trim()) {
        setErrors({ name: 'Name is required' });
        return;
      }
      if (!authForm.email.trim()) {
        setErrors({ email: 'Email is required' });
        return;
      }
      if (authForm.password.length < 6) {
        setErrors({ password: 'Password must be at least 6 characters' });
        return;
      }
      if (authForm.password !== authForm.confirmPassword) {
        setErrors({ confirmPassword: 'Passwords do not match' });
        return;
      }

      const newUser = { 
        id: Date.now(), 
        name: authForm.name, 
        email: authForm.email, 
        password: authForm.password 
      };
      setUsers([...users, newUser]);
      alert('Registration successful! Please login.');
      setAuthView('login');
      setAuthForm({ name: '', email: '', password: '', confirmPassword: '' });
    } else {
      if (!authForm.email.trim() || !authForm.password) {
        setErrors({ email: 'Please enter email and password' });
        return;
      }

      const user = users.find(u => u.email === authForm.email && u.password === authForm.password);
      if (user) {
        setIsAuthenticated(true);
        setCurrentUser(user);
        setCurrentPage('home');
        setAuthForm({ name: '', email: '', password: '', confirmPassword: '' });
      } else {
        setErrors({ email: 'Invalid email or password' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
          {authView === 'login' ? 'Welcome Back' : 'Create Account'}
        </h1>

        <div className="flex gap-2 mb-6">
          <button 
            onClick={() => {
              setAuthView('login');
              setErrors({});
              setAuthForm({ name: '', email: '', password: '', confirmPassword: '' });
            }} 
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
              authView === 'login' 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Login
          </button>
          <button 
            onClick={() => {
              setAuthView('register');
              setErrors({});
              setAuthForm({ name: '', email: '', password: '', confirmPassword: '' });
            }} 
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
              authView === 'register' 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Register
          </button>
        </div>

        {authView === 'register' && (
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Name</label>
            <input 
              type="text" 
              value={authForm.name} 
              onChange={(e) => setAuthForm({...authForm, name: e.target.value})} 
              className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" 
              placeholder="Enter your name" 
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Email</label>
          <input 
            type="email" 
            value={authForm.email} 
            onChange={(e) => setAuthForm({...authForm, email: e.target.value})} 
            className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" 
            placeholder="Enter your email" 
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Password</label>
          <input 
            type="password" 
            value={authForm.password} 
            onChange={(e) => setAuthForm({...authForm, password: e.target.value})} 
            className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" 
            placeholder="Enter your password" 
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        {authView === 'register' && (
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Confirm Password</label>
            <input 
              type="password" 
              value={authForm.confirmPassword} 
              onChange={(e) => setAuthForm({...authForm, confirmPassword: e.target.value})} 
              className="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-600 focus:outline-none" 
              placeholder="Confirm password" 
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>
        )}

        <button 
          onClick={(e) => handleAuthSubmit(e, authView)} 
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
        >
          {authView === 'login' ? 'Login' : 'Register'}
        </button>
      </div>
    </div>
  );
}