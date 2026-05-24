import { useEffect, useState, useRef } from 'react';
import { TrendingUp, Zap, ArrowRight, Play, Check } from 'lucide-react';

type LandingPageProps = {
  onGetStarted: () => void;
};

// ===== SCROLL OBSERVER HOOK =====
function useScrollVisible(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ===== COUNTER ANIMATION HOOK =====
function useCounter(end: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useScrollVisible(0.3);

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    let raf: number;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * (end - start) + start));
      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visible, end, duration]);

  return { count, ref, visible };
}

// ===== NAVBAR =====
function Navbar({ onGetStarted }: { onGetStarted: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#faf6f1]/95 backdrop-blur-md shadow-sm border-b border-[#1a535c]/8' : 'bg-transparent'
    } slide-down`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">📊</span>
            <span className="font-heading text-xl sm:text-2xl font-bold text-[#1a535c]">Trend Mandi</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('features')} className="nav-link text-sm font-medium text-[#2c2c2c]/70">Features</button>
            <button onClick={() => scrollTo('how-it-works')} className="nav-link text-sm font-medium text-[#2c2c2c]/70">How it Works</button>
            <button onClick={() => scrollTo('pricing')} className="nav-link text-sm font-medium text-[#2c2c2c]/70">Pricing</button>
          </div>

          <button onClick={onGetStarted} className="btn-cta px-5 py-2.5 text-white rounded-xl text-sm font-semibold shadow-md">
            Try Free
          </button>
        </div>
      </div>
    </nav>
  );
}

// ===== FLOATING EMOJIS =====
function FloatingEmojis() {
  const emojis = ['📱', '🎬', '🔥', '📈', '✨', '🎯', '🚀', '💡'];
  const positions = [
    { top: '8%', left: '5%' }, { top: '15%', right: '8%' },
    { top: '40%', left: '3%' }, { top: '55%', right: '5%' },
    { top: '70%', left: '10%' }, { top: '80%', right: '12%' },
    { top: '25%', left: '15%' }, { top: '60%', right: '18%' },
  ];

  return (
    <>
      {emojis.map((emoji, i) => (
        <span
          key={i}
          className="floating-emoji text-3xl sm:text-4xl"
          style={{ ...positions[i], position: 'absolute' as const }}
        >
          {emoji}
        </span>
      ))}
    </>
  );
}

// ===== HERO SECTION =====
function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const headline = "Trend dekho. Plan pao. Viral ho jao.";
  const words = headline.split(' ');

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <FloatingEmojis />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className={`space-y-8 ${heroVisible ? 'fade-in-up' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="badge-pill bg-[#1a535c]/8 text-[#1a535c]">
              <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse"></span>
              500+ Creators Already Using It
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-heading font-bold text-[#1a535c] leading-[1.1] tracking-tight">
              {words.map((word, i) => (
                <span
                  key={i}
                  className={`hero-word inline-block ${word.endsWith('.') ? 'mr-2 lg:mr-3' : 'mr-2 lg:mr-2.5'}`}
                  style={{
                    animationDelay: `${300 + i * 80}ms`,
                    animationFillMode: 'forwards',
                    opacity: 0,
                  }}
                >
                  {word}
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <p className={`text-lg sm:text-xl text-[#2c2c2c]/70 leading-relaxed max-w-lg ${
              heroVisible ? 'fade-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '900ms', animationFillMode: 'forwards' }}>
              AI-powered research agent jo trending topics analyse karta hai, viral scripts likhta hai, aur shoot-ready plan banata hai — 30 seconds mein.
            </p>

            {/* Buttons */}
            <div className={`flex flex-wrap items-center gap-4 ${
              heroVisible ? 'fade-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '1100ms', animationFillMode: 'forwards' }}>
              <button
                onClick={onGetStarted}
                className="btn-cta px-8 py-4 text-white rounded-2xl text-lg font-semibold shadow-lg flex items-center gap-2"
              >
                Try Free — 3 Credits
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-4 text-[#1a535c] font-semibold text-lg flex items-center gap-2 hover:gap-3 transition-all"
              >
                <Play className="w-5 h-5" />
                Kaise kaam karta hai
              </button>
            </div>

            {/* Trust Row */}
            <div className={`flex items-center gap-3 ${
              heroVisible ? 'fade-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '1300ms', animationFillMode: 'forwards' }}>
              <div className="flex items-center">
                <div className="trust-avatar bg-gradient-to-br from-[#ff6b35] to-[#ff8f5a]">P</div>
                <div className="trust-avatar bg-gradient-to-br from-[#1a535c] to-[#2d7a86]">R</div>
                <div className="trust-avatar bg-gradient-to-br from-[#10b981] to-[#34d399]">A</div>
                <div className="trust-avatar bg-gradient-to-br from-[#f59e0b] to-[#fbbf24]">S</div>
              </div>
              <span className="text-sm text-[#2c2c2c]/70 font-medium">500+ creators already on board</span>
            </div>
          </div>

          {/* Right Column — Mockup Card */}
          <div className={`flex justify-center lg:justify-end ${heroVisible ? 'fade-in-right' : 'opacity-0'}`} style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
            <div className="relative">
              {/* Main mockup card */}
              <div className="mockup-card float-animation p-6 sm:p-8 w-[320px] sm:w-[380px]">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1a535c] to-[#ff6b35] flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-heading font-bold text-[#1a535c]">Trend Mandi</span>
                </div>

                {/* Topic Input */}
                <div className="bg-[#faf6f1] rounded-xl p-3.5 mb-5 border border-[#1a535c]/10">
                  <p className="text-[10px] text-[#2c2c2c]/50 mb-1">Topic or URL</p>
                  <p className="text-sm text-[#1a535c] font-semibold">AI Tools for Creators</p>
                </div>

                {/* Platform row */}
                <div className="flex items-center gap-2 mb-5 text-xs text-[#2c2c2c]/60">
                  <span className="w-5 h-5 rounded bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-[8px] font-bold">IG</span>
                  Instagram Reels
                </div>

                {/* Variant Pills */}
                <div className="space-y-2.5 mb-5">
                  <div className="variant-pill bg-[#1a535c]/10 text-[#1a535c] flex items-center justify-between">
                    <span className="flex items-center gap-2"><Check className="w-3 h-3" /> Safe</span>
                    <span className="text-[10px] opacity-60">Proven format</span>
                  </div>
                  <div className="variant-pill bg-[#ff6b35]/10 text-[#ff6b35] flex items-center justify-between">
                    <span className="flex items-center gap-2"><Zap className="w-3 h-3" /> Creative</span>
                    <span className="text-[10px] opacity-60">Unique angle</span>
                  </div>
                  <div className="variant-pill bg-[#10b981]/10 text-[#10b981] flex items-center justify-between">
                    <span className="flex items-center gap-2"><TrendingUp className="w-3 h-3" /> High-Growth</span>
                    <span className="text-[10px] opacity-60">Maximum viral</span>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="bg-gradient-to-r from-[#ff6b35] to-[#ff8f5a] text-white text-center py-3 rounded-xl text-sm font-bold">
                  Generate Plan
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-3 -right-3 sm:-right-6 badge-pill bg-gradient-to-r from-[#1a535c] to-[#2d7a86] text-white text-[11px] shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                🔥 Spiking Trend +240%
              </div>
              <div className="absolute top-1/3 -left-4 sm:-left-8 badge-pill bg-gradient-to-r from-[#10b981] to-[#34d399] text-white text-[11px] shadow-lg" style={{ animation: 'floatCard 3.5s ease-in-out infinite', animationDelay: '-1s' }}>
                ✅ Plan Ready 30 sec
              </div>
              <div className="absolute bottom-6 -right-2 sm:-right-5 badge-pill bg-gradient-to-r from-[#ff6b35] to-[#ff8f5a] text-white text-[11px] shadow-lg" style={{ animation: 'floatCard 4s ease-in-out infinite', animationDelay: '-2s' }}>
                ⚡ 1 Credit Used
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== STATS BAR =====
function StatsBar() {
  const creators = useCounter(500);
  const plans = useCounter(10000);
  const seconds = useCounter(30);
  const countries = useCounter(15);

  const stats = [
    { count: creators.count, suffix: '+', label: 'Creators', fmt: false },
    { count: plans.count, suffix: '+', label: 'Plans Generated', fmt: true },
    { count: seconds.count, suffix: 's', label: 'Average Time', fmt: false },
    { count: countries.count, suffix: '+', label: 'Countries', fmt: false },
  ];

  return (
    <section className="teal-gradient py-16 relative overflow-hidden" ref={creators.ref}>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white relative z-10">
        {stats.map((stat, i) => (
          <div key={i} className={`scroll-reveal ${creators.visible ? 'visible' : ''}`} style={{ transitionDelay: `${i * 100}ms` }}>
            <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
              {stat.fmt ? stat.count.toLocaleString() : stat.count}{stat.suffix}
            </div>
            <div className="text-white/70 text-sm md:text-base font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="cta-dots left-0 top-0 opacity-10"></div>
      <div className="cta-dots right-0 bottom-0 opacity-10"></div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function HowItWorks() {
  const { ref, visible } = useScrollVisible(0.15);

  const steps = [
    { icon: '🔍', title: 'Topic Daalo', desc: 'Koi bhi trend, keyword ya YouTube/Instagram URL paste karo', gradient: 'step-icon-teal' },
    { icon: '🤖', title: 'AI Research Karta Hai', desc: '30 seconds mein 3 shoot-ready variants — script, visuals, ad copy sab ready', gradient: 'step-icon-orange' },
    { icon: '🎬', title: 'Viral Ho Jao', desc: 'Camera ke saamne jao with a complete production plan in hand', gradient: 'step-icon-green' },
  ];

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-[#faf6f1] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${visible ? 'scroll-slide-up visible' : 'scroll-slide-up'}`}>
          <p className="text-sm font-semibold text-[#ff6b35] mb-2 tracking-wide uppercase">How it Works</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1a535c]">Itna Simple Hai</h2>
        </div>

        <div className="relative">
          {/* Connecting dotted line */}
          <svg className="hidden md:block absolute top-20 left-0 right-0 h-2" style={{ zIndex: 0 }}>
            <line x1="20%" y1="50%" x2="45%" y2="50%" stroke="#1a535c" strokeWidth="2.5" className={`dotted-arrow ${visible ? 'visible' : ''}`} />
            <line x1="55%" y1="50%" x2="80%" y2="50%" stroke="#ff6b35" strokeWidth="2.5" className={`dotted-arrow ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.4s' }} />
          </svg>

          <div className="grid md:grid-cols-3 gap-8 relative" style={{ zIndex: 1 }}>
            {steps.map((step, i) => (
              <div
                key={i}
                className={`step-card bg-white rounded-2xl p-8 shadow-md border border-[#1a535c]/6 text-center scroll-reveal ${
                  visible ? 'visible' : ''
                }`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                <div className={`step-icon-circle ${step.gradient} text-white`}>
                  <span className="text-4xl">{step.icon}</span>
                </div>
                <div className="text-sm font-bold text-[#ff6b35] mb-2">Step {i + 1}</div>
                <h3 className="font-heading text-xl font-bold text-[#1a535c] mb-3">{step.title}</h3>
                <p className="text-[#2c2c2c]/65 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== FEATURES GRID =====
function FeaturesSection() {
  const { ref, visible } = useScrollVisible(0.1);

  const features = [
    { icon: '🎯', title: '3 Viral Variants', desc: 'Safe, Creative, High-Growth — choose your risk level', color: 'feature-icon-teal' },
    { icon: '🧠', title: 'AI Reasoning Box', desc: 'Samjho kyun ye trend kaam karega, not just what to do', color: 'feature-icon-orange' },
    { icon: '🎬', title: 'Production Copilot', desc: 'Script, camera angles, lighting, thumbnail — sab ready', color: 'feature-icon-green' },
    { icon: '🌍', title: 'Multi-Platform', desc: 'Instagram Reels, YouTube Shorts, LinkedIn, Twitter/X', color: 'feature-icon-teal' },
    { icon: '🗣️', title: 'Hinglish Support', desc: 'Indian creators ke liye — English ya Hinglish, tumhare rule', color: 'feature-icon-orange' },
    { icon: '⚡', title: '30 Second Results', desc: 'Instant shoot-ready plan, no waiting, no guessing', color: 'feature-icon-green' },
  ];

  return (
    <section id="features" ref={ref} className="py-24 bg-white relative overflow-hidden">
      <div className="bg-shape w-40 h-40 bg-[#ff6b35] rounded-full -top-20 -right-20 opacity-4"></div>
      <div className="bg-shape w-32 h-32 bg-[#1a535c] rounded-full -bottom-20 -left-20 opacity-4" style={{ animationDelay: '-8s' }}></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${visible ? 'scroll-slide-up visible' : 'scroll-slide-up'}`}>
          <p className="text-sm font-semibold text-[#ff6b35] mb-2 tracking-wide uppercase">Features</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1a535c]">Kya Milega Tumhe?</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className={`feature-card scroll-reveal ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${100 + i * 80}ms` }}
            >
              <div className={`feature-icon ${f.color} rounded-2xl`}>
                <span className="text-2xl">{f.icon}</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-[#1a535c] mb-2">{f.title}</h3>
              <p className="text-[#2c2c2c]/60 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  const { ref, visible } = useScrollVisible(0.15);

  const testimonials = [
    {
      text: 'Pehli baar meri reel 100k views gayi! Trend Mandi ne exact script diya tha.',
      author: 'Priya S.', location: 'Mumbai', initials: 'PS',
      gradient: 'from-pink-500 to-orange-400', highlight: '100k views',
    },
    {
      text: 'Script likhna band kar diya. AI reasoning box se samajh aata hai kyun kaam karega.',
      author: 'Rahul K.', location: 'Delhi', initials: 'RK',
      gradient: 'from-blue-500 to-teal-400', highlight: 'Time saved',
    },
    {
      text: 'Dubai se Indian audience ke liye content banata hun. Global reach badha diya.',
      author: 'Ahmed R.', location: 'Dubai', initials: 'AR',
      gradient: 'from-green-500 to-yellow-400', highlight: 'Global reach',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#faf6f1] relative overflow-hidden">
      <div className="bg-shape w-48 h-48 bg-[#1a535c] rounded-full -top-24 -left-24 opacity-4"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${visible ? 'scroll-slide-up visible' : 'scroll-slide-up'}`}>
          <p className="text-sm font-semibold text-[#ff6b35] mb-2 tracking-wide uppercase">Testimonials</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1a535c]">Creators Love Trend Mandi</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-6 shadow-md border border-[#1a535c]/6 card-hover scroll-reveal ${
                visible ? 'visible' : ''
              }`}
              style={{ transitionDelay: `${100 + i * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm`}>
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-[#1a535c] text-sm">{t.author}</p>
                  <p className="text-xs text-[#2c2c2c]/50">{t.location}</p>
                </div>
                <span className="ml-auto px-2.5 py-1 bg-[#ff6b35]/10 text-[#ff6b35] rounded-full text-[10px] font-bold">{t.highlight}</span>
              </div>
              <p className="text-[#2c2c2c]/70 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((s) => (
                  <span key={s} className="testimonial-star text-lg">&#9733;</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FINAL CTA =====
function FinalCTA({ onGetStarted }: { onGetStarted: () => void }) {
  const { ref, visible } = useScrollVisible(0.3);

  return (
    <section id="pricing" ref={ref} className="py-16 px-4">
      <div className={`cta-section max-w-5xl mx-auto py-20 px-6 sm:px-16 text-center scroll-reveal ${
        visible ? 'visible' : ''
      }`}>
        <div className="cta-dots left-8 top-8 opacity-10"></div>
        <div className="cta-dots right-8 bottom-8 opacity-10"></div>

        <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4 relative z-10">
          Ready Ho? Shuru Karo!
        </h2>
        <p className="text-white/70 text-lg mb-8 relative z-10">
          3 free credits — koi credit card nahi chahiye
        </p>
        <button
          onClick={onGetStarted}
          className="btn-animate pulse-continuous px-10 py-5 bg-[#ff6b35] text-white rounded-2xl text-lg font-bold shadow-2xl relative z-10"
        >
          Get Started Free
        </button>
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="border-t border-[#1a535c]/8 py-10 bg-[#faf6f1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">📊</span>
            <span className="font-heading text-lg font-bold text-[#1a535c]">Trend Mandi</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-[#2c2c2c]/50">
            <span>Features</span>
            <span>How it Works</span>
            <span>Pricing</span>
            <span>Privacy</span>
          </div>
          <p className="text-sm text-[#2c2c2c]/40">&copy; 2026 Trend Mandi. Built for India.</p>
        </div>
      </div>
    </footer>
  );
}

// ===== MAIN LANDING PAGE =====
export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#faf6f1] page-transition">
      <Navbar onGetStarted={onGetStarted} />
      <HeroSection onGetStarted={onGetStarted} />
      <StatsBar />
      <HowItWorks />
      <FeaturesSection />
      <Testimonials />
      <FinalCTA onGetStarted={onGetStarted} />
      <Footer />
    </div>
  );
}
