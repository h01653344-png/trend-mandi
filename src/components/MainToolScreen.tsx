import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../lib/auth-context';
import { supabase, Variant, AdVariation, CreativeGuidelines, ContentDeconstruction, CompetitiveAnalysis } from '../lib/supabase';
import { generateMockResultAsync } from '../lib/mock-ai';
import {
  TrendingUp, Zap, Target, Save, Instagram, Youtube, Linkedin, Twitter,
  Copy, Check, ChevronDown, Loader2, BarChart3, Lightbulb, Palette,
  Megaphone, Search, Eye, Film, ArrowRight
} from 'lucide-react';

type Platform = 'Instagram Reels' | 'YouTube Shorts' | 'LinkedIn' | 'Twitter/X';
type Language = 'english' | 'hinglish';

const platformIcons = {
  'Instagram Reels': Instagram,
  'YouTube Shorts': Youtube,
  'LinkedIn': Linkedin,
  'Twitter/X': Twitter,
};

const freshnessEmojis = { spiking: '🔥', growing: '📈', cooling: '⚠️' };

const adAngleLabels: Record<string, { label: string; color: string }> = {
  curiosity: { label: 'Curiosity-Driven', color: '#1a535c' },
  'pain-point': { label: 'Pain-Point Solving', color: '#ff6b35' },
  urgency: { label: 'Urgency-Based', color: '#dc2626' },
};

type MainToolScreenProps = {
  onNavigate: (page: 'tool' | 'saved' | 'profile') => void;
  onShowWaitlist: () => void;
};

export default function MainToolScreen({ onNavigate, onShowWaitlist }: MainToolScreenProps) {
  const { profile, refreshProfile } = useAuth();
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState<Platform>('Instagram Reels');
  const [language, setLanguage] = useState<Language>('english');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    trend_freshness: string;
    variants: Variant[];
    ad_variations: AdVariation[];
    creative_guidelines: CreativeGuidelines;
    content_deconstruction: ContentDeconstruction;
    competitive_analysis: CompetitiveAnalysis;
    workflow_steps: string[];
  } | null>(null);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showPlatformDropdown, setShowPlatformDropdown] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [variantAnimation, setVariantAnimation] = useState<number[]>([]);
  const [savePulse, setSavePulse] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'scripts' | 'ads' | 'creative' | 'analysis'>('scripts');

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cycle loading steps (agentic workflow visualization)
  useEffect(() => {
    if (loading && result === null) {
      setCompletedSteps([]);
      const interval = setInterval(() => {
        setLoadingStepIndex((prev) => {
          const next = prev + 1;
          setCompletedSteps((c) => [...c, prev]);
          return next;
        });
      }, 550);
      return () => clearInterval(interval);
    }
  }, [loading, result]);

  // Animate variants appearing
  useEffect(() => {
    if (result?.variants) {
      setVariantAnimation([]);
      result.variants.forEach((_, index) => {
        setTimeout(() => setVariantAnimation((prev) => [...prev, index]), index * 200);
      });
    }
  }, [result]);

  // Close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowPlatformDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic or URL');
      return;
    }
    if (!profile || profile.credits <= 0) {
      onShowWaitlist();
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);
    setLoadingStepIndex(0);
    setCompletedSteps([]);
    setActiveTab('scripts');

    try {
      const data = await generateMockResultAsync(topic.trim(), platform, language);
      setResult(data);

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ credits: profile.credits - 1 })
        .eq('id', profile.id);

      if (updateError) throw updateError;

      await supabase.from('usage_log').insert({
        user_id: profile.id,
        action: 'generate_viral_plan',
        credits_used: 1,
        topic: topic.trim(),
      });

      refreshProfile();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (variant: Variant) => {
    if (!profile || !result) return;

    setSavingId(variant.type);
    setSavePulse(variant.type);

    try {
      const { error } = await supabase.from('saved_ideas').insert({
        user_id: profile.id,
        trend_topic: topic,
        variant_type: variant.type,
        script: variant.script,
        visuals: variant.visuals,
        shooting_guide: variant.shooting_guide,
        thumbnail_concept: variant.thumbnail_concept,
        platform,
        trend_freshness: result.trend_freshness,
        ai_reasoning: variant.reasoning,
        ad_variations: result.ad_variations,
        creative_guidelines: result.creative_guidelines,
        competitive_analysis: result.competitive_analysis,
        content_deconstruction: result.content_deconstruction,
      });

      if (error) throw error;
    } catch (err) {
      console.error('Failed to save:', err);
    } finally {
      setSavingId(null);
      setTimeout(() => setSavePulse(null), 300);
    }
  };

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!profile) return null;

  const PlatformIcon = platformIcons[platform];
  const workflowSteps = result?.workflow_steps || [
    'Scanning viral databases...',
    'Extracting competitor transcripts & metrics...',
    'Deconstructing hook patterns & pacing...',
    'Analyzing thumbnail design trends...',
    'Reverse engineering ad strategies...',
    'Generating high-retention scripts...',
    'Creating ad copy variations...',
    'Building creative guidelines...',
  ];

  return (
    <div className="min-h-screen bg-[#faf6f1] page-transition">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#faf6f1]/95 backdrop-blur-sm border-b border-[#1a535c]/10 slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => onNavigate('tool')} className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-[#1a535c]" />
              <span className="text-xl font-semibold text-[#1a535c]">Trend Mandi</span>
            </button>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-[#1a535c]/10 shadow-sm">
                <Zap className="w-4 h-4 text-[#ff6b35]" />
                <span className="text-sm font-medium text-[#2c2c2c]">{profile.credits} credits</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => onNavigate('saved')} className="px-3 py-2 text-sm text-[#2c2c2c]/70 hover:text-[#1a535c] transition-colors">Saved Ideas</button>
                <button onClick={() => onNavigate('profile')} className="px-3 py-2 text-sm text-[#2c2c2c]/70 hover:text-[#1a535c] transition-colors">Profile</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 p-6 sm:p-8 mb-8 card-hover fade-in-up">
          <h2 className="text-2xl font-bold text-[#1a535c] mb-6">
            AI Research Agent
          </h2>

          <div className="space-y-6">
            {/* Topic Input */}
            <div>
              <label className="block text-sm font-medium text-[#2c2c2c] mb-2">
                Topic, Keyword, or Paste a YouTube/Instagram URL
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., AI tools, or paste youtube.com/watch?v=..."
                className="input-glow w-full px-4 py-3 rounded-lg border border-[#1a535c]/20 bg-[#faf6f1] transition-all"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
            </div>

            {/* Platform and Language */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div ref={dropdownRef} className="relative">
                <label className="block text-sm font-medium text-[#2c2c2c] mb-2">Platform</label>
                <button
                  onClick={() => setShowPlatformDropdown(!showPlatformDropdown)}
                  className="input-glow w-full px-4 py-3 rounded-lg border border-[#1a535c]/20 bg-[#faf6f1] transition-all flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <PlatformIcon className="w-4 h-4 text-[#2c2c2c]/70" />
                    <span className="text-[#2c2c2c]">{platform}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#2c2c2c]/50 transition-transform ${showPlatformDropdown ? 'rotate-180' : ''}`} />
                </button>
                {showPlatformDropdown && (
                  <div className="dropdown-animate enter absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-[#1a535c]/10 overflow-hidden z-10">
                    {(Object.keys(platformIcons) as Platform[]).map((p) => {
                      const Icon = platformIcons[p];
                      return (
                        <button
                          key={p}
                          onClick={() => { setPlatform(p); setShowPlatformDropdown(false); }}
                          className={`w-full px-4 py-3 flex items-center gap-2 hover:bg-[#faf6f1] transition-colors text-left ${platform === p ? 'bg-[#1a535c]/5' : ''}`}
                        >
                          <Icon className="w-4 h-4 text-[#2c2c2c]/70" />
                          <span className="text-[#2c2c2c]">{p}</span>
                          {platform === p && <Check className="w-4 h-4 text-[#1a535c] ml-auto" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2c2c2c] mb-2">Language</label>
                <div className="flex rounded-lg border border-[#1a535c]/20 overflow-hidden">
                  <button
                    onClick={() => setLanguage('english')}
                    className={`toggle-slide flex-1 py-3 text-sm font-medium ${language === 'english' ? 'bg-[#ff6b35] text-white shadow-md' : 'bg-[#faf6f1] text-[#2c2c2c]/70 hover:bg-white'}`}
                  >English</button>
                  <button
                    onClick={() => setLanguage('hinglish')}
                    className={`toggle-slide flex-1 py-3 text-sm font-medium ${language === 'hinglish' ? 'bg-[#ff6b35] text-white shadow-md' : 'bg-[#faf6f1] text-[#2c2c2c]/70 hover:bg-white'}`}
                  >Hinglish</button>
                </div>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !topic.trim()}
              className="btn-animate w-full py-4 bg-[#ff6b35] text-white rounded-xl text-lg font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="inline-block min-w-[200px] text-left">
                    {workflowSteps[Math.min(loadingStepIndex, workflowSteps.length - 1)]}
                  </span>
                </>
              ) : (
                <>
                  <Target className="w-5 h-5" />
                  Generate Viral Plan (1 credit)
                </>
              )}
            </button>
          </div>
        </div>

        {/* Agentic Workflow Steps (visible during loading) */}
        {loading && (
          <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 p-6 mb-8 fade-in-up">
            <h3 className="text-lg font-bold text-[#1a535c] mb-4 flex items-center gap-2">
              <Search className="w-5 h-5" /> Research Agent Workflow
            </h3>
            <div className="space-y-3">
              {workflowSteps.map((step, index) => {
                const isCompleted = completedSteps.includes(index);
                const isCurrent = index === loadingStepIndex && !isCompleted;
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-300 ${
                      isCompleted ? 'bg-[#1a535c] text-white' : isCurrent ? 'bg-[#ff6b35] text-white animate-pulse' : 'bg-gray-200 text-gray-400'
                    }`}>
                      {isCompleted ? '✓' : index + 1}
                    </div>
                    <span className={`text-sm transition-all duration-300 ${
                      isCompleted ? 'text-[#1a535c] font-medium' : isCurrent ? 'text-[#ff6b35] font-medium' : 'text-[#2c2c2c]/40'
                    }`}>
                      {step}
                    </span>
                    {isCompleted && <Check className="w-4 h-4 text-[#1a535c] ml-auto" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Results Section */}
        {result && (
          <div className="space-y-6 fade-in-up">
            {/* Trend Freshness + Competitive Overview */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl shadow-lg border border-[#1a535c]/10 p-6 flex items-center gap-4 flip-in card-hover">
                <span className="text-4xl">{freshnessEmojis[result.trend_freshness as keyof typeof freshnessEmojis]}</span>
                <div>
                  <p className="text-sm text-[#2c2c2c]/70">Trend Status</p>
                  <p className="text-xl font-semibold text-[#1a535c] capitalize">{result.trend_freshness}</p>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-lg border border-[#1a535c]/10 p-6 flex items-center gap-4 flip-in card-hover" style={{ animationDelay: '100ms' }}>
                <BarChart3 className="w-8 h-8 text-[#ff6b35]" />
                <div>
                  <p className="text-sm text-[#2c2c2c]/70">Niche Maturity</p>
                  <p className="text-xl font-semibold text-[#1a535c] capitalize">{result.competitive_analysis.niche_maturity}</p>
                  <p className="text-xs text-[#2c2c2c]/60">Avg. Engagement: {result.competitive_analysis.avg_engagement}</p>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-1 bg-white rounded-xl shadow-lg border border-[#1a535c]/10 p-1.5">
              {[
                { id: 'scripts' as const, label: 'Scripts & Variants', icon: Film },
                { id: 'ads' as const, label: 'Ad Variations', icon: Megaphone },
                { id: 'creative' as const, label: 'Creative Guidelines', icon: Palette },
                { id: 'analysis' as const, label: 'Deep Analysis', icon: Eye },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === id ? 'bg-[#1a535c] text-white shadow-md' : 'text-[#2c2c2c]/70 hover:bg-[#faf6f1]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>

            {/* ===== TAB: Scripts & Variants ===== */}
            {activeTab === 'scripts' && (
              <div className="grid gap-6">
                {result.variants.map((variant, index) => (
                  <div
                    key={variant.type}
                    className={`bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover ${
                      variantAnimation.includes(index) ? 'flip-in' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="px-6 py-4 bg-gradient-to-r from-[#1a535c]/5 to-[#ff6b35]/5 border-b border-[#1a535c]/10">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-[#1a535c] capitalize">{variant.type} Approach</h3>
                        <button
                          onClick={() => handleSave(variant)}
                          disabled={savingId === variant.type}
                          className={`btn-animate px-3 py-1.5 bg-[#1a535c] text-white rounded-lg text-sm font-medium shadow-md disabled:opacity-50 flex items-center gap-1 ${
                            savePulse === variant.type ? 'pulse-on-click' : ''
                          }`}
                        >
                          {savingId === variant.type ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                          Save
                        </button>
                      </div>
                    </div>
                    <div className="p-6 space-y-6">
                      {/* AI Reasoning */}
                      <div className="bg-[#1a535c]/5 rounded-lg p-4 border-l-4 border-[#1a535c]">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Why AI Suggested This</p>
                        <p className="text-[#2c2c2c]">{variant.reasoning}</p>
                      </div>
                      {/* Script */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1a535c]">High-Retention Script</h4>
                          <button
                            onClick={() => handleCopy(`Hook: ${variant.script.hook}\n\nBody: ${variant.script.body}\n\nCTA: ${variant.script.cta}`, variant.type)}
                            className="btn-animate text-sm text-[#ff6b35] hover:text-[#e65a2b] flex items-center gap-1"
                          >
                            {copiedId === variant.type ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            {copiedId === variant.type ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                        <div className="space-y-3">
                          <div className="bg-[#faf6f1] rounded-lg p-4">
                            <p className="text-sm text-[#1a535c] font-medium mb-1">Hook</p>
                            <p className="text-[#2c2c2c]">{variant.script.hook}</p>
                          </div>
                          <div className="bg-[#faf6f1] rounded-lg p-4">
                            <p className="text-sm text-[#1a535c] font-medium mb-1">Body</p>
                            <p className="text-[#2c2c2c]">{variant.script.body}</p>
                          </div>
                          <div className="bg-[#faf6f1] rounded-lg p-4">
                            <p className="text-sm text-[#1a535c] font-medium mb-1">CTA</p>
                            <p className="text-[#2c2c2c]">{variant.script.cta}</p>
                          </div>
                        </div>
                      </div>
                      {/* Visuals */}
                      <div>
                        <h4 className="font-semibold text-[#1a535c] mb-3">Visual/B-roll Suggestions</h4>
                        <ul className="space-y-2">
                          {variant.visuals.map((visual, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-[#2c2c2c]">
                              <span className="text-[#ff6b35] font-medium">{idx + 1}.</span>{visual}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {/* Shooting Guide */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-[#faf6f1] rounded-lg p-4">
                          <p className="text-sm text-[#1a535c] font-medium mb-2">Camera Angles</p>
                          <ul className="space-y-1 text-[#2c2c2c] text-sm">
                            {variant.shooting_guide.camera_angles.map((angle, idx) => <li key={idx}>• {angle}</li>)}
                          </ul>
                        </div>
                        <div className="bg-[#faf6f1] rounded-lg p-4">
                          <p className="text-sm text-[#1a535c] font-medium mb-2">Lighting Tips</p>
                          <ul className="space-y-1 text-[#2c2c2c] text-sm">
                            {variant.shooting_guide.lighting_tips.map((tip, idx) => <li key={idx}>• {tip}</li>)}
                          </ul>
                        </div>
                      </div>
                      {/* Thumbnail Concept */}
                      <div className="bg-gradient-to-br from-[#1a535c]/5 to-[#ff6b35]/5 rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-2">Thumbnail Concept</p>
                        <p className="text-[#2c2c2c]">{variant.thumbnail_concept}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ===== TAB: Ad Variations ===== */}
            {activeTab === 'ads' && (
              <div className="grid gap-6">
                {result.ad_variations.map((ad, index) => {
                  const angleInfo = adAngleLabels[ad.angle];
                  return (
                    <div
                      key={ad.angle}
                      className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover flip-in"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <div className="px-6 py-4 border-b border-[#1a535c]/10" style={{ background: `linear-gradient(to right, ${angleInfo.color}11, ${angleInfo.color}05)` }}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="px-2.5 py-1 rounded-full text-xs font-bold text-white" style={{ backgroundColor: angleInfo.color }}>
                              {angleInfo.label}
                            </span>
                            <h3 className="text-lg font-bold text-[#1a535c]">{ad.headline}</h3>
                          </div>
                          <span className="text-xs text-[#2c2c2c]/60 bg-[#faf6f1] px-2 py-1 rounded">Est. CTR: {ad.estimated_ctr}</span>
                        </div>
                      </div>
                      <div className="p-6 space-y-4">
                        <div className="bg-[#faf6f1] rounded-lg p-4">
                          <p className="text-sm text-[#1a535c] font-medium mb-1">Ad Body Copy</p>
                          <p className="text-[#2c2c2c]">{ad.body}</p>
                        </div>
                        <div className="bg-gradient-to-r from-[#ff6b35]/10 to-[#1a535c]/10 rounded-lg p-4 flex items-center justify-between">
                          <div>
                            <p className="text-sm text-[#1a535c] font-medium">Call-to-Action</p>
                            <p className="text-lg font-bold text-[#ff6b35]">{ad.cta}</p>
                          </div>
                          <ArrowRight className="w-6 h-6 text-[#ff6b35]" />
                        </div>
                        <div className="bg-[#1a535c]/5 rounded-lg p-4">
                          <p className="text-sm text-[#1a535c] font-medium mb-1">Target Audience</p>
                          <p className="text-[#2c2c2c] text-sm">{ad.target_audience}</p>
                        </div>
                        <button
                          onClick={() => handleCopy(`Headline: ${ad.headline}\n\nBody: ${ad.body}\n\nCTA: ${ad.cta}\n\nTarget: ${ad.target_audience}`, `ad-${ad.angle}`)}
                          className="btn-animate text-sm text-[#ff6b35] hover:text-[#e65a2b] flex items-center gap-1"
                        >
                          {copiedId === `ad-${ad.angle}` ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          {copiedId === `ad-${ad.angle}` ? 'Copied!' : 'Copy Ad Copy'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ===== TAB: Creative Guidelines ===== */}
            {activeTab === 'creative' && (
              <div className="grid gap-6">
                {/* Thumbnail Design */}
                <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover flip-in">
                  <div className="px-6 py-4 bg-gradient-to-r from-[#1a535c]/5 to-[#ff6b35]/5 border-b border-[#1a535c]/10">
                    <h3 className="text-lg font-bold text-[#1a535c] flex items-center gap-2">
                      <Palette className="w-5 h-5" /> Thumbnail Design Guidelines
                    </h3>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Primary Color</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.thumbnail.primary_color}</p>
                      </div>
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Text Style</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.thumbnail.text_style}</p>
                      </div>
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Layout</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.thumbnail.layout}</p>
                      </div>
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Emotion</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.thumbnail.emotion}</p>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-[#1a535c]/5 to-[#ff6b35]/5 rounded-lg p-4">
                      <p className="text-sm text-[#1a535c] font-medium mb-2">Thumbnail Design Prompt</p>
                      <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.thumbnail.example_prompt}</p>
                      <button
                        onClick={() => handleCopy(result.creative_guidelines.thumbnail.example_prompt, 'thumb-prompt')}
                        className="btn-animate mt-2 text-sm text-[#ff6b35] hover:text-[#e65a2b] flex items-center gap-1"
                      >
                        {copiedId === 'thumb-prompt' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copiedId === 'thumb-prompt' ? 'Copied!' : 'Copy Prompt'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Video Production Style */}
                <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover flip-in" style={{ animationDelay: '150ms' }}>
                  <div className="px-6 py-4 bg-gradient-to-r from-[#ff6b35]/5 to-[#1a535c]/5 border-b border-[#1a535c]/10">
                    <h3 className="text-lg font-bold text-[#1a535c] flex items-center gap-2">
                      <Film className="w-5 h-5" /> Video Production Style
                    </h3>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Pacing</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.video_style.pacing}</p>
                      </div>
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Tone</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.video_style.tone}</p>
                      </div>
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Opening Style</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.video_style.opening_style}</p>
                      </div>
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Music Suggestion</p>
                        <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.video_style.music_suggestion}</p>
                      </div>
                    </div>
                    <div className="bg-[#faf6f1] rounded-lg p-4">
                      <p className="text-sm text-[#1a535c] font-medium mb-1">Editing Pattern</p>
                      <p className="text-[#2c2c2c] text-sm">{result.creative_guidelines.video_style.editing_pattern}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===== TAB: Deep Analysis ===== */}
            {activeTab === 'analysis' && (
              <div className="grid gap-6">
                {/* Content Deconstruction */}
                <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover flip-in">
                  <div className="px-6 py-4 bg-gradient-to-r from-[#1a535c]/5 to-[#ff6b35]/5 border-b border-[#1a535c]/10">
                    <h3 className="text-lg font-bold text-[#1a535c] flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" /> Content Deconstruction — Why Videos Go Viral
                    </h3>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="bg-[#faf6f1] rounded-lg p-4">
                      <p className="text-sm text-[#1a535c] font-medium mb-1">Hook Analysis</p>
                      <p className="text-[#2c2c2c] text-sm">{result.content_deconstruction.hook_analysis}</p>
                    </div>
                    <div className="bg-[#faf6f1] rounded-lg p-4">
                      <p className="text-sm text-[#1a535c] font-medium mb-1">Pacing Breakdown</p>
                      <p className="text-[#2c2c2c] text-sm">{result.content_deconstruction.pacing_breakdown}</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Tone Assessment</p>
                        <p className="text-[#2c2c2c] text-sm">{result.content_deconstruction.tone_assessment}</p>
                      </div>
                      <div className="bg-[#faf6f1] rounded-lg p-4">
                        <p className="text-sm text-[#1a535c] font-medium mb-1">Visual Storytelling</p>
                        <p className="text-[#2c2c2c] text-sm">{result.content_deconstruction.visual_storytelling}</p>
                      </div>
                    </div>
                    <div className="bg-[#faf6f1] rounded-lg p-4">
                      <p className="text-sm text-[#1a535c] font-medium mb-1">Script Structure</p>
                      <p className="text-[#2c2c2c] text-sm">{result.content_deconstruction.script_structure}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#1a535c] font-medium mb-2">Retention Triggers</p>
                      <div className="flex flex-wrap gap-2">
                        {result.content_deconstruction.retention_triggers.map((trigger, i) => (
                          <span key={i} className="px-3 py-1.5 bg-[#1a535c]/10 text-[#1a535c] rounded-full text-xs font-medium">{trigger}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Competitive Analysis */}
                <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover flip-in" style={{ animationDelay: '150ms' }}>
                  <div className="px-6 py-4 bg-gradient-to-r from-[#ff6b35]/5 to-[#1a535c]/5 border-b border-[#1a535c]/10">
                    <h3 className="text-lg font-bold text-[#1a535c] flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" /> Competitive Intelligence
                    </h3>
                  </div>
                  <div className="p-6 space-y-6">
                    {/* Top Performers */}
                    <div>
                      <p className="text-sm text-[#1a535c] font-medium mb-3">Top Performing Videos in This Niche</p>
                      <div className="space-y-2">
                        {result.competitive_analysis.top_performers.map((video, i) => (
                          <div key={i} className="flex items-center justify-between bg-[#faf6f1] rounded-lg p-3">
                            <div className="flex items-center gap-3">
                              <span className="w-6 h-6 rounded-full bg-[#1a535c] text-white text-xs flex items-center justify-center font-bold">{i + 1}</span>
                              <span className="text-[#2c2c2c] text-sm font-medium">{video.title}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-[#2c2c2c]/70">
                              <span className="text-[#ff6b35] font-semibold">{video.views}</span>
                              <span>{video.engagement_rate} eng.</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Common Patterns */}
                    <div>
                      <p className="text-sm text-[#1a535c] font-medium mb-2">Common Patterns in Top Content</p>
                      <ul className="space-y-1">
                        {result.competitive_analysis.common_patterns.map((pattern, i) => (
                          <li key={i} className="flex items-start gap-2 text-[#2c2c2c] text-sm">
                            <ArrowRight className="w-4 h-4 text-[#1a535c] shrink-0 mt-0.5" />{pattern}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Gap Opportunities */}
                    <div className="bg-gradient-to-br from-[#1a535c]/5 to-[#ff6b35]/5 rounded-lg p-4">
                      <p className="text-sm text-[#1a535c] font-medium mb-2">Gap Opportunities — Your Edge</p>
                      <ul className="space-y-1">
                        {result.competitive_analysis.gap_opportunities.map((gap, i) => (
                          <li key={i} className="flex items-start gap-2 text-[#2c2c2c] text-sm">
                            <Zap className="w-4 h-4 text-[#ff6b35] shrink-0 mt-0.5" />{gap}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
