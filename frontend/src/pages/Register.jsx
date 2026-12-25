import { AuthVisualPanel } from '../components/AuthBackground';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useAuth from '../useAuth';
import PasswordField from '../components/PasswordField';

const strengthColors = ['bg-gray-200', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-emerald-400'];
const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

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
    <main className="auth-layout">
      <AuthVisualPanel />
      <section className="auth-form"><div>
        <h1>Create your account</h1>
        <p className="auth-intro">Register your CloudVault workspace.</p>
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
            
            whileTap={{ scale: 0.99 }}
            className="flex w-full items-center justify-center rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition disabled:opacity-60"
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
      </div></section>
    </main>
  );
};
export default Register;
