import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Lock, User, AlertCircle, GraduationCap } from 'lucide-react';
interface AdminLoginProps {
  onLogin: () => void;
  credentials: {
    login: string;
    password: string;
  };
}

export default function AdminLogin({ onLogin, credentials }: AdminLoginProps) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isBlocked) {
      setIsBlocked(false);
      setAttempts(0);
    }
  }, [timeLeft, isBlocked]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isBlocked) return;

    const validLogin = credentials?.login || 'aliacademy_admin';
    const validPassword = credentials?.password || 'Ali@2024#secure';

    if (login === validLogin && password === validPassword) {
      onLogin();
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setError('Login yoki parol noto\'g\'ri!');
      
      if (newAttempts >= 3) {
        setIsBlocked(true);
        setTimeLeft(30);
        setError('Ko\'p marta noto\'g\'ri urinish. 30 soniyaga bloklandingiz.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-10 relative z-10"
      >
        <div className="text-center mb-10">
          <div className="bg-accent w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent/20">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
          <p className="text-text/50 text-sm">Tizimga kirish uchun ma'lumotlarni kiriting</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-text/40 uppercase tracking-widest mb-2 ml-1">Login</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30" size={18} />
              <input
                type="text"
                required
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                disabled={isBlocked}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-accent transition-all disabled:opacity-50"
                placeholder="aliacademy_admin"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-text/40 uppercase tracking-widest mb-2 ml-1">Parol</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isBlocked}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-accent transition-all disabled:opacity-50"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-accent text-sm bg-accent/10 p-3 rounded-lg border border-accent/20"
            >
              <AlertCircle size={16} />
              <span>{error} {isBlocked && `(${timeLeft}s)`}</span>
            </motion.div>
          )}

          <button
            type="submit"
            disabled={isBlocked}
            className="btn-primary w-full py-4 text-lg font-bold disabled:opacity-50 disabled:hover:scale-100"
          >
            {isBlocked ? `Bloklangan (${timeLeft}s)` : 'Kirish'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
