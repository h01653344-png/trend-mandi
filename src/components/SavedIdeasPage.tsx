import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../lib/auth-context';
import { supabase, SavedIdea, CompetitiveAnalysis } from '../lib/supabase';
import {
  TrendingUp, Instagram, Youtube, Linkedin, Twitter,
  ChevronDown, ChevronUp, Loader2, Trash2, Film, Megaphone, Palette, Eye
} from 'lucide-react';

type SavedIdeasPageProps = {
  onNavigate: (page: 'tool' | 'saved' | 'profile') => void;
};

const platformIcons: Record<string, React.ComponentType<{ className?: string }>> = {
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

export default function SavedIdeasPage({ onNavigate }: SavedIdeasPageProps) {
  const { profile } = useAuth();
  const [ideas, setIdeas] = useState<SavedIdea[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<Record<string, 'scripts' | 'ads' | 'creative' | 'analysis'>>({});

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (profile) fetchIdeas();
  }, [profile]);

  useEffect(() => {
    ideas.forEach((_, index) => {
      setTimeout(() => setVisibleCards((prev) => [...prev, index]), index * 150);
    });
  }, [ideas]);

  const fetchIdeas = async () => {
    if (!profile) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('saved_ideas')
      .select('*')
      .eq('user_id', profile.id)
      .order('created_at', { ascending: false });

    if (data && !error) setIdeas(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!profile) return;
    setDeletingId(id);
    const { error } = await supabase
      .from('saved_ideas')
      .delete()
      .eq('id', id)
      .eq('user_id', profile.id);

    if (!error) setIdeas(ideas.filter((idea) => idea.id !== id));
    setDeletingId(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  const getTab = (id: string) => activeTab[id] || 'scripts';

  if (!profile) return null;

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
            <div className="flex items-center gap-2">
              <button onClick={() => onNavigate('tool')} className="px-3 py-2 text-sm text-[#2c2c2c]/70 hover:text-[#1a535c] transition-colors">Generator</button>
              <button onClick={() => onNavigate('profile')} className="px-3 py-2 text-sm text-[#2c2c2c]/70 hover:text-[#1a535c] transition-colors">Profile</button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-[#1a535c] mb-6 fade-in-left">Saved Ideas</h1>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-[#1a535c]" />
          </div>
        ) : ideas.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg border border-[#1a535c]/10 p-12 text-center card-hover fade-in-up">
            <p className="text-[#2c2c2c]/70 mb-4">No saved ideas yet.</p>
            <button
              onClick={() => onNavigate('tool')}
              className="btn-animate px-4 py-2 bg-[#ff6b35] text-white rounded-lg font-medium shadow-md"
            >Generate Your First Plan</button>
          </div>
        ) : (
          <div className="grid gap-4">
            {ideas.map((idea, index) => {
              const PlatformIcon = platformIcons[idea.platform] || TrendingUp;
              const isExpanded = expandedId === idea.id;
              const isVisible = visibleCards.includes(index);
              const tab = getTab(idea.id);

              return (
                <div
                  key={idea.id}
                  ref={(el) => { cardRefs.current[index] = el; }}
                  className={`bg-white rounded-xl shadow-lg border border-[#1a535c]/10 overflow-hidden card-hover ${
                    isVisible ? 'flip-in' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Card Header */}
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : idea.id)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#faf6f1]/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#1a535c]/10 flex items-center justify-center">
                        <PlatformIcon className="w-5 h-5 text-[#1a535c]" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-[#1a535c]">{idea.trend_topic}</p>
                        <div className="flex items-center gap-2 text-sm text-[#2c2c2c]/70">
                          <span className="capitalize">{idea.variant_type}</span>
                          <span>•</span>
                          <span>{idea.platform}</span>
                          <span>•</span>
                          <span>{formatDate(idea.created_at)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{freshnessEmojis[idea.trend_freshness as keyof typeof freshnessEmojis] || '📊'}</span>
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-[#2c2c2c]/50" /> : <ChevronDown className="w-5 h-5 text-[#2c2c2c]/50" />}
                    </div>
                  </button>

                  {/* Expanded Content */}
                  <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[4000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-6 pb-6 border-t border-[#1a535c]/10 pt-4 space-y-4">
                      {/* Sub-tabs */}
                      <div className="flex gap-1 bg-[#faf6f1] rounded-lg p-1">
                        {[
                          { id: 'scripts' as const, label: 'Script', icon: Film },
                          { id: 'ads' as const, label: 'Ads', icon: Megaphone },
                          { id: 'creative' as const, label: 'Creative', icon: Palette },
                          { id: 'analysis' as const, label: 'Analysis', icon: Eye },
                        ].map(({ id, label, icon: Icon }) => (
                          <button
                            key={id}
                            onClick={() => setActiveTab((prev) => ({ ...prev, [idea.id]: id }))}
                            className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-xs font-medium transition-all ${
                              tab === id ? 'bg-[#1a535c] text-white' : 'text-[#2c2c2c]/70 hover:bg-white'
                            }`}
                          >
                            <Icon className="w-3 h-3" />{label}
                          </button>
                        ))}
                      </div>

                      {/* Tab: Scripts */}
                      {tab === 'scripts' && (
                        <>
                          {idea.ai_reasoning && (
                            <div className="bg-[#1a535c]/5 rounded-lg p-4 border-l-4 border-[#1a535c]">
                              <p className="text-sm text-[#1a535c] font-medium mb-1">Why AI Suggested This</p>
                              <p className="text-[#2c2c2c]">{idea.ai_reasoning}</p>
                            </div>
                          )}
                          <div>
                            <h4 className="font-semibold text-[#1a535c] mb-3">Script</h4>
                            <div className="space-y-3">
                              <div className="bg-[#faf6f1] rounded-lg p-4">
                                <p className="text-sm text-[#1a535c] font-medium mb-1">Hook</p>
                                <p className="text-[#2c2c2c]">{idea.script?.hook || 'N/A'}</p>
                              </div>
                              <div className="bg-[#faf6f1] rounded-lg p-4">
                                <p className="text-sm text-[#1a535c] font-medium mb-1">Body</p>
                                <p className="text-[#2c2c2c]">{idea.script?.body || 'N/A'}</p>
                              </div>
                              <div className="bg-[#faf6f1] rounded-lg p-4">
                                <p className="text-sm text-[#1a535c] font-medium mb-1">CTA</p>
                                <p className="text-[#2c2c2c]">{idea.script?.cta || 'N/A'}</p>
                              </div>
                            </div>
                          </div>
                          {idea.visuals && Array.isArray(idea.visuals) && idea.visuals.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-[#1a535c] mb-3">Visual/B-roll Suggestions</h4>
                              <ul className="space-y-2">
                                {idea.visuals.map((visual: string, idx: number) => (
                                  <li key={idx} className="flex items-start gap-2 text-[#2c2c2c]">
                                    <span className="text-[#ff6b35] font-medium">{idx + 1}.</span>{visual}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          <div className="grid sm:grid-cols-2 gap-4">
                            {idea.shooting_guide?.camera_angles && (
                              <div className="bg-[#faf6f1] rounded-lg p-4">
                                <p className="text-sm text-[#1a535c] font-medium mb-2">Camera Angles</p>
                                <ul className="space-y-1 text-[#2c2c2c] text-sm">
                                  {idea.shooting_guide.camera_angles.map((angle: string, idx: number) => <li key={idx}>• {angle}</li>)}
                                </ul>
                              </div>
                            )}
                            {idea.shooting_guide?.lighting_tips && (
                              <div className="bg-[#faf6f1] rounded-lg p-4">
                                <p className="text-sm text-[#1a535c] font-medium mb-2">Lighting Tips</p>
                                <ul className="space-y-1 text-[#2c2c2c] text-sm">
                                  {idea.shooting_guide.lighting_tips.map((tip: string, idx: number) => <li key={idx}>• {tip}</li>)}
                                </ul>
                              </div>
                            )}
                          </div>
                          {idea.thumbnail_concept && (
                            <div className="bg-gradient-to-br from-[#1a535c]/5 to-[#ff6b35]/5 rounded-lg p-4">
                              <p className="text-sm text-[#1a535c] font-medium mb-2">Thumbnail Concept</p>
                              <p className="text-[#2c2c2c]">{idea.thumbnail_concept}</p>
                            </div>
                          )}
                        </>
                      )}

                      {/* Tab: Ads */}
                      {tab === 'ads' && idea.ad_variations && Array.isArray(idea.ad_variations) && idea.ad_variations.length > 0 && (
                        <div className="space-y-3">
                          {(idea.ad_variations as Array<{ angle: string; headline: string; body: string; cta: string; target_audience: string; estimated_ctr: string }>).map((ad) => {
                            const angleInfo = adAngleLabels[ad.angle] || { label: ad.angle, color: '#1a535c' };
                            return (
                              <div key={ad.angle} className="bg-[#faf6f1] rounded-lg p-4 border-l-4" style={{ borderColor: angleInfo.color }}>
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{ backgroundColor: angleInfo.color }}>{angleInfo.label}</span>
                                  <span className="text-sm font-bold text-[#1a535c]">{ad.headline}</span>
                                </div>
                                <p className="text-[#2c2c2c] text-sm mb-2">{ad.body}</p>
                                <div className="flex items-center justify-between text-xs text-[#2c2c2c]/70">
                                  <span className="text-[#ff6b35] font-semibold">CTA: {ad.cta}</span>
                                  <span>Est. CTR: {ad.estimated_ctr}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Tab: Creative */}
                      {tab === 'creative' && idea.creative_guidelines && typeof idea.creative_guidelines === 'object' && (
                        <div className="space-y-3">
                          {(idea.creative_guidelines as { thumbnail: Record<string, string>; video_style: Record<string, string> }).thumbnail && (
                            <div className="bg-[#faf6f1] rounded-lg p-4">
                              <p className="text-sm text-[#1a535c] font-medium mb-2">Thumbnail Design</p>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                {Object.entries((idea.creative_guidelines as { thumbnail: Record<string, string> }).thumbnail).map(([key, value]) => (
                                  <div key={key}>
                                    <span className="text-[#1a535c] font-medium capitalize">{key.replace(/_/g, ' ')}: </span>
                                    <span className="text-[#2c2c2c]/80">{value}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {(idea.creative_guidelines as { video_style: Record<string, string> }).video_style && (
                            <div className="bg-[#faf6f1] rounded-lg p-4">
                              <p className="text-sm text-[#1a535c] font-medium mb-2">Video Production Style</p>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                {Object.entries((idea.creative_guidelines as { video_style: Record<string, string> }).video_style).map(([key, value]) => (
                                  <div key={key}>
                                    <span className="text-[#1a535c] font-medium capitalize">{key.replace(/_/g, ' ')}: </span>
                                    <span className="text-[#2c2c2c]/80">{value}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Tab: Analysis */}
                      {tab === 'analysis' && (
                        <>
                          {idea.content_deconstruction && typeof idea.content_deconstruction === 'object' && (
                            <div className="bg-[#faf6f1] rounded-lg p-4">
                              <p className="text-sm text-[#1a535c] font-medium mb-2">Content Deconstruction</p>
                              <div className="space-y-2 text-sm">
                                {Object.entries((idea.content_deconstruction as Record<string, unknown>)).map(([key, value]) => (
                                  <div key={key}>
                                    <span className="text-[#1a535c] font-medium capitalize">{key.replace(/_/g, ' ')}: </span>
                                    {Array.isArray(value) ? (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {(value as string[]).map((item, i) => (
                                          <span key={i} className="px-2 py-0.5 bg-[#1a535c]/10 text-[#1a535c] rounded-full text-xs">{item}</span>
                                        ))}
                                      </div>
                                    ) : (
                                      <span className="text-[#2c2c2c]/80">{String(value)}</span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {idea.competitive_analysis && typeof idea.competitive_analysis === 'object' && (() => {
                            const ca = idea.competitive_analysis as CompetitiveAnalysis;
                            return (
                            <div className="bg-[#faf6f1] rounded-lg p-4">
                              <p className="text-sm text-[#1a535c] font-medium mb-2">Competitive Analysis</p>
                              <div className="space-y-2 text-sm">
                                {ca.top_performers && ca.top_performers.length > 0 && (
                                  <div>
                                    <span className="text-[#1a535c] font-medium">Top Performers:</span>
                                    {ca.top_performers.map((video, i) => (
                                      <div key={i} className="flex justify-between py-1 text-[#2c2c2c]/80">
                                        <span>{video.title}</span>
                                        <span className="text-[#ff6b35]">{video.views}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {ca.gap_opportunities && ca.gap_opportunities.length > 0 && (
                                  <div className="mt-2">
                                    <span className="text-[#1a535c] font-medium">Gap Opportunities:</span>
                                    <ul className="mt-1 space-y-1">
                                      {ca.gap_opportunities.map((gap: string, i: number) => (
                                        <li key={i} className="text-[#2c2c2c]/80">• {gap}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </div>
                            );
                          })()}
                        </>
                      )}

                      {/* Delete Button */}
                      <div className="pt-4">
                        <button
                          onClick={() => handleDelete(idea.id)}
                          disabled={deletingId === idea.id}
                          className="btn-animate px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                          {deletingId === idea.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
