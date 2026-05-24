import { useState } from 'react';
import { useAuth } from '../lib/auth-context';
import { supabase } from '../lib/supabase';
import { TrendingUp, Zap, Mail, LogOut, Loader2, Check } from 'lucide-react';

type ProfilePageProps = {
  onNavigate: (page: 'tool' | 'saved' | 'profile') => void;
};

export default function ProfilePage({ onNavigate }: ProfilePageProps) {
  const { profile, signOut, refreshProfile } = useAuth();
  const [language, setLanguage] = useState<'english' | 'hinglish'>(
    profile?.language_preference || 'english'
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleLanguageChange = async (newLanguage: 'english' | 'hinglish') => {
    if (!profile) return;

    setLanguage(newLanguage);
    setSaving(true);
    setSaved(false);

    const { error } = await supabase
      .from('profiles')
      .update({ language_preference: newLanguage })
      .eq('id', profile.id);

    if (!error) {
      refreshProfile();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
    setSaving(false);
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-[#faf6f1] page-transition">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#faf6f1]/95 backdrop-blur-sm border-b border-[#1a535c]/10 slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('tool')}
              className="flex items-center gap-2"
            >
              <TrendingUp className="w-6 h-6 text-[#1a535c]" />
              <span className="text-xl font-semibold text-[#1a535c]">Trend Mandi</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('tool')}
                className="px-3 py-2 text-sm text-[#2c2c2c]/70 hover:text-[#1a535c] transition-colors"
              >
                Generator
              </button>
              <button
                onClick={() => onNavigate('saved')}
                className="px-3 py-2 text-sm text-[#2c2c2c]/70 hover:text-[#1a535c] transition-colors"
              >
                Saved Ideas
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-[#1a535c] mb-6 fade-in-left">Profile</h1>

        <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover fade-in-up">
          {/* Profile Info */}
          <div className="p-6 border-b border-[#1a535c]/10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#1a535c]/10 flex items-center justify-center">
                <Mail className="w-8 h-8 text-[#1a535c]" />
              </div>
              <div>
                <p className="text-lg font-semibold text-[#1a535c]">{profile.email}</p>
                <p className="text-sm text-[#2c2c2c]/70">Member since{' '}
                  {new Date(profile.created_at).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Credits */}
          <div className="p-6 border-b border-[#1a535c]/10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-[#1a535c] mb-1">Credits Remaining</h3>
                <p className="text-sm text-[#2c2c2c]/70">
                  Use credits to generate viral content plans
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-[#ff6b35]/10 rounded-lg">
                <Zap className="w-5 h-5 text-[#ff6b35]" />
                <span className="text-2xl font-bold text-[#ff6b35]">
                  {profile.credits}
                </span>
              </div>
            </div>
          </div>

          {/* Language Preference */}
          <div className="p-6 border-b border-[#1a535c]/10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-[#1a535c] mb-1">
                  Language Preference
                </h3>
                <p className="text-sm text-[#2c2c2c]/70">
                  Choose your preferred language for content generation
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex rounded-lg border border-[#1a535c]/20 overflow-hidden">
                  <button
                    onClick={() => handleLanguageChange('english')}
                    className={`toggle-slide px-4 py-2 text-sm font-medium flex items-center gap-1 ${
                      language === 'english'
                        ? 'bg-[#ff6b35] text-white shadow-md'
                        : 'bg-white text-[#2c2c2c]/70 hover:bg-[#faf6f1]'
                    }`}
                  >
                    English
                    {language === 'english' && !saving && saved && (
                      <Check className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => handleLanguageChange('hinglish')}
                    className={`toggle-slide px-4 py-2 text-sm font-medium flex items-center gap-1 ${
                      language === 'hinglish'
                        ? 'bg-[#ff6b35] text-white shadow-md'
                        : 'bg-white text-[#2c2c2c]/70 hover:bg-[#faf6f1]'
                    }`}
                  >
                    Hinglish
                    {language === 'hinglish' && !saving && saved && (
                      <Check className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {saving && <Loader2 className="w-4 h-4 animate-spin text-[#1a535c]" />}
              </div>
            </div>
          </div>

          {/* Upgrade (Placeholder) */}
          <div className="p-6 border-b border-[#1a535c]/10 bg-gradient-to-r from-[#1a535c]/5 to-[#ff6b35]/5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-[#1a535c] mb-1">
                  Upgrade to Pro
                </h3>
                <p className="text-sm text-[#2c2c2c]/70">
                  Get unlimited credits and premium features
                </p>
              </div>
              <button
                disabled
                className="px-4 py-2 bg-[#1a535c] text-white rounded-lg font-medium opacity-50 cursor-not-allowed"
              >
                Coming Soon
              </button>
            </div>
          </div>

          {/* Sign Out */}
          <div className="p-6">
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="btn-animate w-full py-3 border border-red-200 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {signingOut ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <LogOut className="w-5 h-5" />
              )}
              Sign Out
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
