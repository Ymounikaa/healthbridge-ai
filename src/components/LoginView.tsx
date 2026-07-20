import React, { useState } from 'react';
import { Phone, Lock, Eye, EyeOff, User, Building, HeartPulse, HelpCircle } from 'lucide-react';
import AudioSpeaker from './AudioSpeaker';

interface LoginViewProps {
  onLoginSuccess: (role: 'worker' | 'doctor' | 'ngo', phoneNumber?: string) => void;
}

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [isProfessionalMode, setIsProfessionalMode] = useState(false);
  const [profRole, setProfRole] = useState<'doctor' | 'ngo'>('doctor');

  // Input states
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Simulation controls
  const [isRegistering, setIsRegistering] = useState(false);

  const handleWorkerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) {
      setError('Please enter a valid mobile number');
      return;
    }
    if (phoneNumber.length < 10) {
      setError('Mobile number should be at least 10 digits');
      return;
    }
    if (!password) {
      setError('Please enter a password');
      return;
    }
    setError('');
    onLoginSuccess('worker', phoneNumber);
  };

  const handleProfessionalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(profRole);
  };

  return (
    <div className="max-w-md mx-auto my-6 px-4" id="login-container">
      {/* Brand Hero - Simplified & Polished */}
      <div className="text-center mb-6">
        <div className="bg-blue-600 text-white p-3.5 rounded-full w-14 h-14 mx-auto flex items-center justify-center shadow-md shadow-blue-100 mb-4">
          <HeartPulse size={30} className="stroke-[2.5]" />
        </div>
        <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl leading-none">
          HealthBridge AI
        </h1>
        <p className="text-xs font-semibold text-blue-600 tracking-wide mt-2">
          Accessible Multilingual Healthcare
        </p>
      </div>

      {!isProfessionalMode ? (
        /* ==========================================
           W O R K E R   /   P A T I E N T   L O G I N
           ========================================== */
        <div className="bg-white rounded-2xl shadow-sm border border-slate-150 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-sans font-bold text-slate-800 text-lg">
                {isRegistering ? 'Create Account' : 'Worker Login'}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {isRegistering ? 'Enter your details to sign up' : 'Sign in to access medical portal'}
              </p>
            </div>
            {/* Single small speaker for instructions, no extra icons */}
            <AudioSpeaker
              text={
                isRegistering
                  ? "Register page. Please type your ten digit mobile number and write a password to sign up."
                  : "Login page. Please write your mobile number and your password, then click Sign In."
              }
              size={15}
              className="bg-blue-50 text-blue-600 rounded-full"
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-medium rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleWorkerSubmit} className="space-y-4">
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Mobile Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone size={16} />
                </div>
                <input
                  id="phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 9876543210"
                  className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-base focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-sans font-medium"
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="pass" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => alert('Demo account: You can sign in using any password!')}
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock size={16} />
                </div>
                <input
                  id="pass"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-2.5 border border-slate-200 rounded-xl text-base focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                  title={showPassword ? "Hide password" : "Show password"}
                  id="show-password-toggle"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs transition-all text-sm flex items-center justify-center gap-2"
              id="worker-login-submit"
            >
              <span>{isRegistering ? 'Register & Continue' : 'Sign In'}</span>
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 text-center">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
              }}
              className="text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
              id="toggle-register-btn"
            >
              {isRegistering ? (
                <span>Already have an account? <span className="text-blue-600 underline">Sign In</span></span>
              ) : (
                <span>New User? <span className="text-blue-600 underline">Create Account</span></span>
              )}
            </button>
          </div>
        </div>
      ) : (
        /* ==========================================
           P R O F E S S I O N A L   L O G I N
           ========================================== */
        <div className="bg-white rounded-2xl shadow-sm border border-slate-150 p-6">
          <div className="mb-4">
            <h3 className="font-sans font-bold text-slate-800 text-lg">
              Doctor / NGO Login
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select your role to sign in to the healthcare network portal.
            </p>
          </div>

          {/* Tab Selection */}
          <div className="grid grid-cols-2 gap-2 mb-4 p-1 bg-slate-50 rounded-xl">
            <button
              type="button"
              onClick={() => setProfRole('doctor')}
              className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                profRole === 'doctor'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-150'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              id="role-select-doctor"
            >
              <User size={14} />
              <span>Doctor</span>
            </button>

            <button
              type="button"
              onClick={() => setProfRole('ngo')}
              className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                profRole === 'ngo'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-150'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              id="role-select-ngo"
            >
              <Building size={14} />
              <span>NGO / Organization</span>
            </button>
          </div>

          <form onSubmit={handleProfessionalSubmit} className="space-y-4">
            <div>
              <label htmlFor="prof-email" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                placeholder={profRole === 'doctor' ? 'doctor@healthbridge.org' : 'ngo@healthbridge.org'}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-blue-600 outline-none transition-all font-sans"
                required
              />
            </div>

            <div>
              <label htmlFor="prof-pass" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                id="prof-pass"
                type="password"
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-blue-600 outline-none transition-all font-mono"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs transition-all text-sm flex items-center justify-center gap-2"
              id="prof-login-submit"
            >
              <span>Access {profRole === 'doctor' ? 'Doctor Portal' : 'NGO Portal'}</span>
            </button>
          </form>
        </div>
      )}

      {/* Visually separated, less prominent Toggle link */}
      <div className="mt-8 text-center" id="separated-professional-toggle">
        <button
          onClick={() => {
            setIsProfessionalMode(!isProfessionalMode);
            setError('');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
          id="professional-login-toggle"
        >
          {isProfessionalMode ? (
            <span>← Go back to Patient / Worker Login</span>
          ) : (
            <span>Doctor or NGO staff? Click here to Login →</span>
          )}
        </button>
      </div>
    </div>
  );
}
