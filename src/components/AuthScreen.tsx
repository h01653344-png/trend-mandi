import { useState } from 'react';
import { useAuth } from '../lib/auth-context';
import { TrendingUp, ArrowRight, Loader2 } from 'lucide-react';

type AuthScreenProps = {
  onBack: () => void;
  onSuccess: () => void;
};

export default function AuthScreen({ onBack, onSuccess }: AuthScreenProps) {
  const { signUp, signIn } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error } = isLogin
        ? await signIn(email, password)
        : await signUp(email, password);

      if (error) {
        setError(error.message);
      } else {
        onSuccess();
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (toLogin: boolean) => {
    setIsLogin(toLogin);
    setError('');
  };

  return (
    <div className="min-h-screen flex font-auth-body page-transition">
      {/* ===== LEFT PANEL (55%) ===== */}
      <div className="hidden lg:flex lg:w-[55%] auth-panel-left items-center justify-center relative">
        {/* Concentric circles */}
        <div className="concentric-circle"></div>
        <div className="concentric-circle"></div>
        <div className="concentric-circle"></div>
        <div className="concentric-circle"></div>
        <div className="concentric-circle"></div>
        <div className="concentric-circle"></div>

        <div className="relative z-10 px-16 max-w-lg">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#ff6b35] to-[#ff8f5a] flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="font-auth-heading text-2xl font-bold text-white">Trend Mandi</span>
          </div>

          {/* Headline */}
          <h1 className="font-auth-heading text-5xl xl:text-6xl font-bold text-white leading-[1.1] mb-4 italic">
            Trend se viral tak <span className="text-[#ff6b35]">30 seconds</span> mein
          </h1>
          <p className="text-white/50 text-base mb-12 leading-relaxed">
            AI-powered research agent jo trending topics analyse karta hai, viral scripts likhta hai, aur shoot-ready plan banata hai.
          </p>

          {/* Floating mini cards */}
          <div className="space-y-3 mb-12">
            <div className="auth-floating-card flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse"></span>
              <div>
                <span className="text-white/90 text-sm font-semibold">Spiking</span>
                <span className="text-white/40 text-xs ml-3">AI Tools jo koi nahi batata</span>
                <span className="text-white/30 text-xs ml-3">Script ready - Instagram</span>
              </div>
            </div>
            <div className="auth-floating-card flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              <div>
                <span className="text-white/90 text-sm font-semibold">Plan Ready</span>
                <span className="text-white/40 text-xs ml-3">Morning Routine experiment</span>
                <span className="text-white/30 text-xs ml-3">Camera guide - YouTube</span>
              </div>
            </div>
            <div className="auth-floating-card flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#fbbf24] animate-pulse"></span>
              <div>
                <span className="text-white/90 text-sm font-semibold">Growing</span>
                <span className="text-white/40 text-xs ml-3">Side Income journey</span>
                <span className="text-white/30 text-xs ml-3">Thumbnail ready</span>
              </div>
            </div>
          </div>

          {/* Testimonial glass card */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center text-white text-xs font-bold">PS</div>
              <div>
                <p className="text-white/90 text-sm font-semibold">Priya S.</p>
                <p className="text-white/40 text-xs">Mumbai</p>
              </div>
              <div className="ml-auto flex gap-0.5">
                {[0,1,2,3,4].map(i => <span key={i} className="glass-star">&#9733;</span>)}
              </div>
            </div>
            <p className="text-white/60 text-sm italic leading-relaxed">
              "Pehli baar meri reel 100k views gayi! Trend Mandi ne exact script diya tha with camera angles aur thumbnail concept."
            </p>
          </div>
        </div>
      </div>

      {/* ===== RIGHT PANEL (45%) ===== */}
      <div className="w-full lg:w-[45%] bg-[#faf6f1] flex items-center justify-center px-6 sm:px-12 py-12 relative">
        <div className="w-full max-w-md auth-slide-in">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a535c] to-[#ff6b35] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="font-auth-heading text-xl font-bold text-[#1a535c]">Trend Mandi</span>
          </div>

          {/* Back link */}
          <button
            onClick={onBack}
            className="text-sm text-[#2c2c2c]/50 hover:text-[#1a535c] transition-colors mb-8 flex items-center gap-1"
          >
            &larr; Back to home
          </button>

          {/* Login / Signup Toggle Tabs */}
          <div className="flex gap-6 mb-8 border-b border-[#1a535c]/10 pb-3">
            <button
              onClick={() => switchTab(true)}
              className={`auth-tab text-lg font-semibold pb-1 ${isLogin ? 'active text-[#1a535c]' : 'text-[#2c2c2c]/40'}`}
            >
              Login
            </button>
            <button
              onClick={() => switchTab(false)}
              className={`auth-tab text-lg font-semibold pb-1 ${!isLogin ? 'active text-[#1a535c]' : 'text-[#2c2c2c]/40'}`}
            >
              Signup
            </button>
          </div>

          {/* ===== LOGIN VIEW ===== */}
          {isLogin && (
            <div className="space-y-6 fade-in-up">
              <div>
                <h2 className="font-auth-heading text-3xl font-bold text-[#1a535c] mb-1">Wapas aao</h2>
                <p className="text-[#2c2c2c]/50 text-sm">Sign in to continue creating viral content</p>
              </div>

              {/* Google Sign In */}
              <button className="btn-google w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white text-[#2c2c2c] font-semibold text-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#1a535c]/10"></div>
                <span className="text-xs text-[#2c2c2c]/30 font-medium">OR</span>
                <div className="flex-1 h-px bg-[#1a535c]/10"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="auth-input-wrapper">
                  <label className="block text-sm font-semibold text-[#1a535c] mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="input-glow w-full px-4 py-3 rounded-xl border border-[#1a535c]/15 bg-white text-[#2c2c2c] text-sm transition-all focus:border-[#ff6b35]"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="auth-input-wrapper">
                  <label className="block text-sm font-semibold text-[#1a535c] mb-1.5">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="input-glow w-full px-4 py-3 rounded-xl border border-[#1a535c]/15 bg-white text-[#2c2c2c] text-sm transition-all focus:border-[#ff6b35]"
                    placeholder="Min 6 characters"
                  />
                </div>

                <div className="text-right">
                  <button type="button" className="text-xs text-[#ff6b35] hover:text-[#e65a2b] font-medium">
                    Forgot password?
                  </button>
                </div>

                {error && (
                  <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-submit-teal w-full py-3.5 text-white rounded-xl font-semibold text-base shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Login Karo <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>

              <p className="text-center text-sm text-[#2c2c2c]/50">
                Naya account hai?{' '}
                <button onClick={() => switchTab(false)} className="text-[#ff6b35] hover:text-[#e65a2b] font-semibold">
                  Signup karo
                </button>
              </p>
            </div>
          )}

          {/* ===== SIGNUP VIEW ===== */}
          {!isLogin && (
            <div className="space-y-6 fade-in-up">
              <div>
                <h2 className="font-auth-heading text-3xl font-bold text-[#1a535c] mb-1">Shuru karo</h2>
                <p className="text-[#2c2c2c]/50 text-sm">Create your account and start going viral</p>
              </div>

              {/* Free credits badge */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#10b981]/10 border border-[#10b981]/20 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
                <span className="text-sm font-semibold text-[#10b981]">3 Free Credits Milenge</span>
                <span className="text-xs text-[#10b981]/60 ml-1">No credit card needed</span>
              </div>

              {/* Google Sign In */}
              <button className="btn-google w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white text-[#2c2c2c] font-semibold text-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#1a535c]/10"></div>
                <span className="text-xs text-[#2c2c2c]/30 font-medium">OR</span>
                <div className="flex-1 h-px bg-[#1a535c]/10"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="auth-input-wrapper">
                  <label className="block text-sm font-semibold text-[#1a535c] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="input-glow w-full px-4 py-3 rounded-xl border border-[#1a535c]/15 bg-white text-[#2c2c2c] text-sm transition-all focus:border-[#ff6b35]"
                    placeholder="Your name"
                  />
                </div>

                <div className="auth-input-wrapper">
                  <label className="block text-sm font-semibold text-[#1a535c] mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="input-glow w-full px-4 py-3 rounded-xl border border-[#1a535c]/15 bg-white text-[#2c2c2c] text-sm transition-all focus:border-[#ff6b35]"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="auth-input-wrapper">
                  <label className="block text-sm font-semibold text-[#1a535c] mb-1.5">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="input-glow w-full px-4 py-3 rounded-xl border border-[#1a535c]/15 bg-white text-[#2c2c2c] text-sm transition-all focus:border-[#ff6b35]"
                    placeholder="Min 6 characters"
                  />
                </div>

                {error && (
                  <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-submit-teal w-full py-3.5 text-white rounded-xl font-semibold text-base shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Account Banao — Free <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>

              <p className="text-center text-sm text-[#2c2c2c]/50">
                Already have account?{' '}
                <button onClick={() => switchTab(true)} className="text-[#ff6b35] hover:text-[#e65a2b] font-semibold">
                  Login karo
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
