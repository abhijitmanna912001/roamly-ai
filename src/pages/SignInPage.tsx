import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const SignInPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/plan');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-gutter py-12">
      <div className="w-full max-w-md space-y-8 glass-panel p-8 md:p-10 rounded-3xl shadow-2xl border border-white/40">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[28px]">explore</span>
          </div>
          <h2 className="font-headline-md text-2xl md:text-3xl font-bold text-on-surface">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="text-on-surface-variant text-sm">
            {isSignUp ? 'Start planning with Quiet Intelligence' : 'Sign in to access your saved itineraries'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="font-label-sm text-xs text-outline font-semibold px-1">EMAIL ADDRESS</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                mail
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.mercer@quietintelligence.ai"
                className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant/40 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center px-1">
              <label className="font-label-sm text-xs text-outline font-semibold">PASSWORD</label>
              {!isSignUp && (
                <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>
              )}
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                lock
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant/40 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest focus:outline-none transition-all"
              />
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full mt-2" variant="primary">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </Button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-outline-variant/40"></div>
          <span className="flex-shrink mx-4 text-outline text-xs uppercase font-semibold">Or continue with</span>
          <div className="flex-grow border-t border-outline-variant/40"></div>
        </div>

        {/* Social buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 py-2.5 px-4 border border-outline-variant/50 rounded-xl hover:bg-surface-container-high transition-colors text-sm font-medium">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-2.5 px-4 border border-outline-variant/50 rounded-xl hover:bg-surface-container-high transition-colors text-sm font-medium">
            <span className="material-symbols-outlined text-[18px]">apple</span>
            <span>Apple</span>
          </button>
        </div>

        {/* Toggle sign in/up */}
        <div className="text-center text-xs text-on-surface-variant">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-primary font-bold hover:underline ml-1"
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
};
