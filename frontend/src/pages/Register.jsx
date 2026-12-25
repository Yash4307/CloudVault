import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useAuth from '../useAuth';
import PasswordField from '../components/PasswordField';

const strengthColors = ['bg-gray-200', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-emerald-400'];
const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

const RegisterCloud = () => (
  <motion.div
    className="mx-auto mb-5 w-36"
    animate={{ y: [0, -7, 0] }}
    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
  >
    <svg viewBox="0 0 180 120" className="w-full drop-shadow-xl">
      <defs>
        <linearGradient id="registerCloud" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      <motion.path
        d="M42 88c-17 0-30-12-30-28 0-15 12-27 27-28 6-17 22-28 41-24 11-13 31-12 40 2 18-1 33 12 35 29 13 3 21 13 21 25 0 14-12 24-28 24H42z"
        fill="url(#registerCloud)"
        animate={{ scale: [0.98, 1.03, 0.98] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="90" cy="61" r="23" fill="#ffffff" opacity="0.95" />
      <path d="M90 58a10 10 0 100-20 10 10 0 000 20zM70 82c4-12 12-18 20-18s16 6 20 18" fill="none" stroke="#4f46e5" strokeWidth="7" strokeLinecap="round" />
    </svg>
  </motion.div>
);

const Register = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, error } = useAuth();
  const navigate = useNavigate();

  const passwordStrength = () => {
    if (password.length === 0) return 0;
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return Math.min(score, 4);
  };

  const strength = passwordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) return;
    setIsSubmitting(true);
    const success = await register(email, username, password);
    setIsSubmitting(false);
    if (success) navigate('/dashboard');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a151d] p-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md rounded-lg border border-[#22343f] bg-[#0d1820] p-8 shadow-2xl shadow-black/30"
      >
        <div className="mb-7 text-center">
          <RegisterCloud />
          <h1 className="text-2xl font-bold text-gray-950 dark:text-white">Create your account</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Start storing your files securely</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300"
          >
            <span className="font-bold">!</span>
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Email address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-950 outline-none transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Username</span>
            <input
              type="text"
              required
              minLength={3}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-950 outline-none transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Password</span>
            <PasswordField value={password} minLength={6} onChange={(e) => setPassword(e.target.value)} />
          </label>

          {password && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <div className="mb-1 flex gap-1">
                {[1, 2, 3, 4].map((level) => (
                  <motion.div
                    key={level}
                    className={`h-1.5 flex-1 rounded-full ${strength >= level ? strengthColors[strength] : 'bg-gray-200 dark:bg-gray-700'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: level * 0.08 }}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {strengthLabels[strength]}
                {password.length > 0 && password.length < 6 && ' (min 6 characters)'}
              </p>
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={isSubmitting || password.length < 6}
            whileHover={{ scale: 1.01, boxShadow: '0 12px 35px rgba(79, 70, 229, 0.32)' }}
            whileTap={{ scale: 0.99 }}
            className="flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition disabled:opacity-60"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <motion.span
                  className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                Creating...
              </span>
            ) : (
              'Create account'
            )}
          </motion.button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-indigo-700 hover:text-indigo-500 dark:text-cyan-300">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
