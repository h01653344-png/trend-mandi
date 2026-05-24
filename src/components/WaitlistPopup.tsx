import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { X, Loader2, CheckCircle } from 'lucide-react';

type WaitlistPopupProps = {
  onClose: () => void;
};

export default function WaitlistPopup({ onClose }: WaitlistPopupProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error } = await supabase.from('waitlist').insert({ email });

      if (error) {
        if (error.code === '23505') {
          setSuccess(true);
        } else {
          setError('Something went wrong. Please try again.');
        }
      } else {
        setSuccess(true);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with fade animation */}
      <div
        className="absolute inset-0 bg-[#1a535c]/50 backdrop-blur-sm fade-in-up"
        onClick={onClose}
      />

      {/* Modal with pop-in animation */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 border border-[#1a535c]/10 pop-in card-hover">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-[#2c2c2c]/50 hover:text-[#2c2c2c] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-4 fade-in-up">
            <div className="w-16 h-16 mx-auto mb-4 bg-[#1a535c]/10 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-[#1a535c]" />
            </div>
            <h3 className="text-xl font-bold text-[#1a535c] mb-2">
              You're on the list!
            </h3>
            <p className="text-[#2c2c2c]/70 mb-6">
              We'll notify you when more credits become available.
            </p>
            <button
              onClick={onClose}
              className="btn-animate px-6 py-2 bg-[#ff6b35] text-white rounded-lg font-medium shadow-md"
            >
              Got it
            </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="w-12 h-12 mx-auto mb-4 bg-[#ff6b35]/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold text-[#1a535c] mb-2">
                You've used all free credits!
              </h3>
              <p className="text-[#2c2c2c]/70">
                Join our priority waitlist to get notified when more credits are
                available.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  className="input-glow w-full px-4 py-3 rounded-lg border border-[#1a535c]/20 bg-[#faf6f1] transition-all"
                />
              </div>

              {error && (
                <div className="px-4 py-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center fade-in-up">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="btn-animate w-full py-3 bg-[#1a535c] text-white rounded-lg font-semibold shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Joining...
                  </>
                ) : (
                  'Join Priority Waitlist'
                )}
              </button>
            </form>

            <p className="text-center text-sm text-[#2c2c2c]/50 mt-4">
              No spam, we promise. Only updates about new credits.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
