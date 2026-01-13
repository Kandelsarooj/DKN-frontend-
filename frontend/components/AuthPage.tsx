import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface AuthPageProps {
  onLogin: (user: User) => void;
  existingUsers: User[];
  onRegister: (newUser: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, existingUsers, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CONSULTANT);
  const [region, setRegion] = useState('EMEA');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const validateForm = () => {
    const errors: string[] = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      errors.push('email');
      setError('Please enter a valid email.');
    } else if (password.length < 8) {
      errors.push('password');
      setError('Password must be at least 8 characters.');
    } else if (!isLogin && !name.trim()) {
      errors.push('name');
      setError('Please enter your full name.');
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setValidationErrors([]);

    if (!validateForm()) return;

    setLoading(true);

    setTimeout(() => {
      const emailLower = email.toLowerCase();
      if (isLogin) {
        const user = existingUsers.find(u => u.email.toLowerCase() === emailLower);
        if (user) {
          onLogin(user);
        } else {
          setError('Email or password not found.');
          setValidationErrors(['email']);
        }
      } else {
        if (existingUsers.some(u => u.email.toLowerCase() === emailLower)) {
          setError('This email is already registered.');
          setValidationErrors(['email']);
        } else {
          const newUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            email: emailLower,
            role,
            points: 0,
            level: 1,
            badges: [],
            region
          };
          onRegister(newUser);
          onLogin(newUser);
        }
      }
      setLoading(false);
    }, 800);
  };

  const inputBase = "w-full px-5 py-4 bg-white border text-slate-900 rounded-2xl outline-none transition-all font-medium placeholder:text-slate-400 text-sm";
  const inputNormal = "border-slate-200 shadow-[0_4px_12px_rgba(0,0,0,0.03)] focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";
  const inputError = "border-rose-300 bg-rose-50/30 ring-2 ring-rose-100 focus:ring-rose-500 focus:border-rose-500";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-600/10 rounded-full blur-[160px] -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-slate-800/20 rounded-full blur-[160px] -ml-32 -mb-32"></div>

      <div className={`max-w-md w-full bg-white p-8 sm:p-12 rounded-[40px] shadow-2xl transition-all border border-slate-100 relative z-10 ${error ? 'animate-shake' : ''}`}>
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-6">
            Welcome
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-slate-900 leading-none">
            VELION<span className="text-indigo-600">.</span>DKN
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mt-3">
            Knowledge Hub
          </p>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-rose-50 border border-rose-100 text-rose-600 text-[11px] font-bold rounded-2xl flex items-start gap-3">
            <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="space-y-5 animate-fadeIn">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  placeholder="Your name" 
                  className={`${inputBase} ${validationErrors.includes('name') ? inputError : inputNormal}`}
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Role</label>
                  <select className={`${inputBase} ${inputNormal}`} value={role} onChange={e => setRole(e.target.value as UserRole)}>
                    <option value={UserRole.CONSULTANT}>Consultant</option>
                    <option value={UserRole.KNOWLEDGE_CHAMPION}>Manager</option>
                    <option value={UserRole.COMPLIANCE_OFFICER}>Auditor</option>
                    <option value={UserRole.SYSTEM_ADMIN}>System Admin</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Region</label>
                  <select className={`${inputBase} ${inputNormal}`} value={region} onChange={e => setRegion(e.target.value)}>
                    <option value="EMEA">EMEA</option>
                    <option value="AMER">AMER</option>
                    <option value="APAC">APAC</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
            <input 
              type="email"
              placeholder="name@velion.com" 
              className={`${inputBase} ${validationErrors.includes('email') ? inputError : inputNormal}`}
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              {isLogin && <button type="button" className="text-[9px] font-bold text-indigo-500">Forgot Password?</button>}
            </div>
            <input 
              type="password" 
              placeholder="Your password" 
              className={`${inputBase} ${validationErrors.includes('password') ? inputError : inputNormal}`}
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
          </div>

          <button 
            disabled={loading}
            className={`w-full py-6 bg-slate-900 text-white font-black uppercase tracking-[0.3em] text-[13px] rounded-[24px] shadow-2xl active:scale-[0.98] transition-all mt-8 flex items-center justify-center gap-3 ${loading ? 'opacity-80' : 'hover:bg-slate-800'}`}
          >
            {loading ? (
              <span>Logging in...</span>
            ) : (
              <span>{isLogin ? 'Login' : 'Create Account'}</span>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setValidationErrors([]);
            }} 
            className="text-[11px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800 transition-colors"
          >
            {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          50% { transform: translateX(8px); }
          75% { transform: translateX(-8px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}} />
    </div>
  );
};

export default AuthPage;