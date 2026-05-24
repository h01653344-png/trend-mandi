// ===== AI-Powered Content & Ad Intelligence Research Agent =====
// Mock engine that simulates an agentic workflow for deep competitive analysis

// --- Type Definitions ---

type AdVariation = {
  angle: 'curiosity' | 'pain-point' | 'urgency';
  headline: string;
  body: string;
  cta: string;
  target_audience: string;
  estimated_ctr: string;
};

type CreativeGuidelines = {
  thumbnail: {
    primary_color: string;
    text_style: string;
    layout: string;
    emotion: string;
    example_prompt: string;
  };
  video_style: {
    pacing: string;
    tone: string;
    opening_style: string;
    editing_pattern: string;
    music_suggestion: string;
  };
};

type ContentDeconstruction = {
  hook_analysis: string;
  pacing_breakdown: string;
  tone_assessment: string;
  visual_storytelling: string;
  script_structure: string;
  retention_triggers: string[];
};

type CompetitiveAnalysis = {
  top_performers: { title: string; views: string; engagement_rate: string }[];
  common_patterns: string[];
  gap_opportunities: string[];
  niche_maturity: 'emerging' | 'growing' | 'saturated';
  avg_engagement: string;
};

type Variant = {
  type: 'safe' | 'creative' | 'high-growth';
  reasoning: string;
  script: {
    hook: string;
    body: string;
    cta: string;
  };
  visuals: string[];
  shooting_guide: {
    camera_angles: string[];
    lighting_tips: string[];
  };
  thumbnail_concept: string;
};

type MockResult = {
  trend_freshness: 'spiking' | 'growing' | 'cooling';
  variants: Variant[];
  ad_variations: AdVariation[];
  creative_guidelines: CreativeGuidelines;
  content_deconstruction: ContentDeconstruction;
  competitive_analysis: CompetitiveAnalysis;
  workflow_steps: string[];
};

// --- Helper: Detect topic category ---
function detectCategory(topic: string) {
  const t = topic.toLowerCase();
  if (t.includes('ai') || t.includes('artificial') || t.includes('chatgpt') || t.includes('tool') || t.includes('llm') || t.includes('gpt')) return 'ai';
  if (t.includes('fashion') || t.includes('style') || t.includes('cloth') || t.includes('outfit') || t.includes('wear')) return 'fashion';
  if (t.includes('food') || t.includes('recipe') || t.includes('cook') || t.includes('meal') || t.includes('dish')) return 'food';
  if (t.includes('fitness') || t.includes('workout') || t.includes('gym') || t.includes('exercise') || t.includes('health')) return 'fitness';
  if (t.includes('travel') || t.includes('trip') || t.includes('destination') || t.includes('vacation') || t.includes('tour')) return 'travel';
  if (t.includes('tech') || t.includes('gadget') || t.includes('phone') || t.includes('app') || t.includes('software')) return 'tech';
  if (t.includes('music') || t.includes('song') || t.includes('dance') || t.includes('beat') || t.includes('reel')) return 'music';
  if (t.includes('money') || t.includes('finance') || t.includes('invest') || t.includes('crypto') || t.includes('stock')) return 'finance';
  if (t.includes('beauty') || t.includes('skincare') || t.includes('makeup') || t.includes('hair')) return 'beauty';
  if (t.includes('education') || t.includes('study') || t.includes('learn') || t.includes('course')) return 'education';
  return 'generic';
}

// --- Helper: Determine trend freshness ---
function getFreshness(category: string): 'spiking' | 'growing' | 'cooling' {
  const spiking = ['ai', 'tech', 'music', 'beauty', 'finance'];
  const growing = ['fashion', 'food', 'fitness', 'travel', 'education'];
  if (spiking.includes(category)) return 'spiking';
  if (growing.includes(category)) return 'growing';
  return 'growing';
}

// --- Content Deconstruction ---
function generateDeconstruction(topic: string, _category: string, isHinglish: boolean): ContentDeconstruction {
  const hooks: Record<string, [string, string]> = {
    ai: isHinglish ? ['Question hook — "Kya tum abhi bhi manually kar rahe ho?" directly challenges status quo, 3-second retention spike', 'Question hook directly challenges status quo, creates 3-second retention spike'] : ['Question hook — "Are you still doing this manually?" directly challenges status quo, 3-second retention spike', 'Question hook directly challenges status quo, creates 3-second retention spike'],
    fashion: isHinglish ? ['Visual hook — Outfit reveal in first frame triggers curiosity gap, viewer waits to see full look', 'Visual hook — Outfit reveal in first frame triggers curiosity gap, viewer waits to see full look'] : ['Visual hook — Outfit reveal in first frame triggers curiosity gap, viewer waits to see full look', 'Visual hook — Outfit reveal in first frame triggers curiosity gap, viewer waits to see full look'],
    food: isHinglish ? ['Sensory hook — Sizzling sound + close-up of dish activates appetite response, immediate engagement', 'Sensory hook — Sizzling sound + close-up of dish activates appetite response, immediate engagement'] : ['Sensory hook — Sizzling sound + close-up of dish activates appetite response, immediate engagement', 'Sensory hook — Sizzling sound + close-up of dish activates appetite response, immediate engagement'],
    default: isHinglish ? ['Pattern interrupt — Unexpected statement ya visual jo scrolling roke, curiosity gap create kare', 'Pattern interrupt — Unexpected statement or visual stops scrolling, creates curiosity gap'] : ['Pattern interrupt — Unexpected statement or visual stops scrolling, creates curiosity gap', 'Pattern interrupt — Unexpected statement or visual stops scrolling, creates curiosity gap'],
  };

  const hookAnalysis = hooks[_category] || hooks.default;

  return {
    hook_analysis: hookAnalysis[0],
    pacing_breakdown: isHinglish
      ? `0-3s: Hook (attention grab), 3-15s: Problem/Setup (relatability), 15-45s: Solution/Value (retention peak), 45-55s: Proof/Demo (credibility), 55-60s: CTA (conversion). ${topic} ke liye first 3 seconds mein 80% viewers decide karte hain stay ya scroll.`
      : `0-3s: Hook (attention grab), 3-15s: Problem/Setup (relatability), 15-45s: Solution/Value (retention peak), 45-55s: Proof/Demo (credibility), 55-60s: CTA (conversion). For ${topic}, 80% of viewers decide to stay or scroll in the first 3 seconds.`,
    tone_assessment: isHinglish
      ? 'Conversational aur relatable tone best perform karta hai. Over-production trust kam karta hai. Authentic, slightly raw feel zyada engagement lata hai — jaise dost baat kar raha ho, professor nahi.'
      : 'Conversational and relatable tone performs best. Over-production reduces trust. Authentic, slightly raw feel drives more engagement — like a friend talking, not a professor.',
    visual_storytelling: isHinglish
      ? 'Show don\'t tell approach kaam karta hai. Text overlays key points pe, B-roll har 3-5 seconds mein change, face reactions interspersed with product/demo shots. Visual variety retention maintain karta hai.'
      : 'Show don\'t tell approach works. Text overlays at key points, B-roll changes every 3-5 seconds, face reactions interspersed with product/demo shots. Visual variety maintains retention.',
    script_structure: isHinglish
      ? 'Hook (open loop) → Problem (empathy) → Promise (what you\'ll get) → Proof (demonstration) → Payoff (result) → CTA (next step). Ye structure "open loop" technique use karta hai — brain ko completion chahiye, isliye video end tak dekhta hai.'
      : 'Hook (open loop) → Problem (empathy) → Promise (what you\'ll get) → Proof (demonstration) → Payoff (result) → CTA (next step). This structure uses the "open loop" technique — the brain needs completion, so viewers watch until the end.',
    retention_triggers: isHinglish
      ? ['Pattern interrupt har 5-7 seconds', 'Curiosity gap — "aur ye sabse important part hai..."', 'Social proof — "1 lakh log ne ye try kiya"', 'Surprise element — unexpected twist midpoint pe', 'Progressive disclosure — information layer by layer']
      : ['Pattern interrupt every 5-7 seconds', 'Curiosity gap — "and the most important part is..."', 'Social proof — "100K people tried this"', 'Surprise element — unexpected twist at midpoint', 'Progressive disclosure — information layer by layer'],
  };
}

// --- Competitive Analysis ---
function generateCompetitiveAnalysis(topic: string, category: string, isHinglish: boolean): CompetitiveAnalysis {
  const topPerformersByCategory: Record<string, { title: string; views: string; engagement_rate: string }[]> = {
    ai: [
      { title: isHinglish ? '5 AI Tools Jo Sab Change Kar Denge' : '5 AI Tools That Change Everything', views: '2.4M', engagement_rate: '8.2%' },
      { title: isHinglish ? 'AI Se Paise Kaise Kamaye 2026' : 'How to Make Money with AI in 2026', views: '1.8M', engagement_rate: '7.5%' },
      { title: isHinglish ? 'ChatGPT Tricks Jo Koi Nahi Batata' : 'ChatGPT Tricks Nobody Tells You', views: '1.2M', engagement_rate: '9.1%' },
    ],
    fashion: [
      { title: isHinglish ? 'Budget Mein Celebrity Look' : 'Celebrity Look on Budget', views: '1.9M', engagement_rate: '7.8%' },
      { title: isHinglish ? '10 Outfits Ek Jacket Se' : '10 Outfits from One Jacket', views: '1.5M', engagement_rate: '8.5%' },
      { title: isHinglish ? 'Street Style India 2026' : 'Indian Street Style 2026', views: '980K', engagement_rate: '6.9%' },
    ],
    food: [
      { title: isHinglish ? '5 Min Restaurant Style Curry' : '5-Min Restaurant Style Curry', views: '3.1M', engagement_rate: '9.3%' },
      { title: isHinglish ? '₹100 Mein Gourmet Meal Challenge' : 'Gourmet Meal in ₹100 Challenge', views: '2.2M', engagement_rate: '8.7%' },
      { title: isHinglish ? 'Street Food Se Ghar Pe Banaya' : 'Made Street Food at Home', views: '1.6M', engagement_rate: '7.2%' },
    ],
    fitness: [
      { title: isHinglish ? 'Gym Bina Ghar Pe 6 Pack' : '6 Pack at Home Without Gym', views: '4.2M', engagement_rate: '6.8%' },
      { title: isHinglish ? '7 Day Transformation Challenge' : '7-Day Transformation Challenge', views: '2.8M', engagement_rate: '9.5%' },
      { title: isHinglish ? 'Ye Exercise Bilkul Mat Karo' : 'Never Do This Exercise', views: '1.9M', engagement_rate: '10.2%' },
    ],
    tech: [
      { title: isHinglish ? 'Phone Ke Hidden Features' : 'Hidden Features in Your Phone', views: '5.1M', engagement_rate: '7.1%' },
      { title: isHinglish ? 'Budget vs Flagship Honest Review' : 'Budget vs Flagship Honest Review', views: '3.3M', engagement_rate: '8.4%' },
      { title: isHinglish ? 'Ye Gadgets Abhi Mat Khareedo' : 'Do NOT Buy These Gadgets Now', views: '2.7M', engagement_rate: '9.8%' },
    ],
    travel: [
      { title: isHinglish ? '₹10K Mein 3 Din Ka Trip' : '3-Day Trip in ₹10K', views: '1.7M', engagement_rate: '7.6%' },
      { title: isHinglish ? 'Hidden Gem Jo Guide Nahi Batate' : 'Hidden Gem Guides Do Not Show', views: '1.3M', engagement_rate: '8.9%' },
      { title: isHinglish ? 'Solo Trip Survival Guide' : 'Solo Trip Survival Guide', views: '980K', engagement_rate: '6.5%' },
    ],
    music: [
      { title: isHinglish ? 'Ye Sound Viral Ho Raha Hai' : 'This Sound Is Going Viral', views: '8.5M', engagement_rate: '12.1%' },
      { title: isHinglish ? 'Trend Pe Apna Twist Daala' : 'My Twist on the Trend', views: '2.3M', engagement_rate: '9.4%' },
      { title: isHinglish ? 'Original Sound Challenge' : 'Original Sound Challenge', views: '1.1M', engagement_rate: '11.2%' },
    ],
    finance: [
      { title: isHinglish ? '₹500 Se Invest Shuru Karo' : 'Start Investing with ₹500', views: '2.9M', engagement_rate: '6.3%' },
      { title: isHinglish ? 'Crypto 2026 — Kya Hoga?' : 'Crypto 2026 — What Will Happen?', views: '1.8M', engagement_rate: '8.1%' },
      { title: isHinglish ? 'Paise Bachane Ke Secret Hacks' : 'Secret Money Saving Hacks', views: '1.4M', engagement_rate: '7.5%' },
    ],
    beauty: [
      { title: isHinglish ? 'Skincare Routine Jo Kaam Karti Hai' : 'Skincare Routine That Actually Works', views: '3.6M', engagement_rate: '8.9%' },
      { title: isHinglish ? 'Drugstore Dupes Luxury Ke' : 'Drugstore Dupes for Luxury Products', views: '2.1M', engagement_rate: '9.7%' },
      { title: isHinglish ? '5 Min Makeup Office Ready' : '5-Min Office-Ready Makeup', views: '1.5M', engagement_rate: '7.4%' },
    ],
    education: [
      { title: isHinglish ? 'Padhai Ka Secret Jo Topper Jaante' : 'Study Secret Only Toppers Know', views: '4.8M', engagement_rate: '7.2%' },
      { title: isHinglish ? '10x Faster Learn Kaise Kare' : 'How to Learn 10x Faster', views: '2.4M', engagement_rate: '8.5%' },
      { title: isHinglish ? 'Free Courses Jo Paid Se Better' : 'Free Courses Better Than Paid Ones', views: '1.7M', engagement_rate: '9.1%' },
    ],
    generic: [
      { title: isHinglish ? `${topic} Ke Baare Mein Jo Pata Ni Tha` : `What You Didn't Know About ${topic}`, views: '1.5M', engagement_rate: '7.2%' },
      { title: isHinglish ? `${topic} Ne Meri Life Badal Di` : `${topic} Changed My Life`, views: '1.1M', engagement_rate: '8.1%' },
      { title: isHinglish ? `${topic} Pe Sab Galat Sochte Hain` : `Everyone Is Wrong About ${topic}`, views: '980K', engagement_rate: '9.3%' },
    ],
  };

  const nicheMaturity: Record<string, 'emerging' | 'growing' | 'saturated'> = {
    ai: 'growing', tech: 'growing', music: 'saturated', beauty: 'saturated',
    fashion: 'growing', food: 'saturated', fitness: 'growing', travel: 'growing',
    finance: 'emerging', education: 'growing', generic: 'growing',
  };

  const commonPatterns: Record<string, string[]> = {
    ai: isHinglish
      ? ['Listicle format with tool demos', 'Before/after productivity comparison', '"Secret tools nobody shares" angle', 'Challenge format: "I used only AI for 7 days"']
      : ['Listicle format with tool demos', 'Before/after productivity comparison', '"Secret tools nobody shares" angle', 'Challenge format: "I used only AI for 7 days"'],
    default: isHinglish
      ? ['Hook-question in first 3 seconds', 'Text overlay at every key point', 'CTA before final payoff', 'Relatable setup before solution']
      : ['Hook-question in first 3 seconds', 'Text overlay at every key point', 'CTA before final payoff', 'Relatable setup before solution'],
  };

  const gaps: Record<string, string[]> = {
    ai: isHinglish
      ? ['Hinglish AI content kam hai — huge gap', 'Industry-specific AI tools content missing', 'AI for beginners (non-tech) underserved', 'Regional language AI tutorials almost none']
      : ['Hinglish AI content is rare — huge gap', 'Industry-specific AI tools content missing', 'AI for beginners (non-tech) underserved', 'Regional language AI tutorials almost nonexistent'],
    default: isHinglish
      ? ['Hinglish content generally kam milta hai', 'Deep tutorial content vs quick tips mein gap hai', 'Niche-specific content underserved hai', 'Authentic storytelling vs scripted content ka scope hai']
      : ['Hinglish content is generally rare', 'Gap between deep tutorials and quick tips', 'Niche-specific content is underserved', 'Authentic storytelling vs scripted content has scope'],
  };

  return {
    top_performers: topPerformersByCategory[category] || topPerformersByCategory.generic,
    common_patterns: commonPatterns[category] || commonPatterns.default,
    gap_opportunities: gaps[category] || gaps.default,
    niche_maturity: nicheMaturity[category] || 'growing',
    avg_engagement: nicheMaturity[category] === 'saturated' ? '5.2%' : nicheMaturity[category] === 'emerging' ? '10.8%' : '7.6%',
  };
}

// --- Ad Variations ---
function generateAdVariations(topic: string, _category: string, isHinglish: boolean): AdVariation[] {
  const curiosity: AdVariation = {
    angle: 'curiosity',
    headline: isHinglish
      ? `${topic} Ka Secret Jo Experts Chupate Hain`
      : `The ${topic} Secret Experts Hide`,
    body: isHinglish
      ? `Top creators ${topic} pe ye strategy use karte hain but kabhi publicly share nahi karte. Ye nahi jaante toh tum important traffic miss kar rahe ho. Discover the method that changed everything...`
      : `Top creators use this strategy on ${topic} but never share it publicly. If you don't know this, you're missing critical traffic. Discover the method that changed everything...`,
    cta: isHinglish
      ? 'Abhi Discover Karo'
      : 'Discover Now',
    target_audience: isHinglish
      ? 'Curious creators jo competition mein aage jana chahte hain'
      : 'Curious creators who want to get ahead of competition',
    estimated_ctr: '4.2%',
  };

  const painPoint: AdVariation = {
    angle: 'pain-point',
    headline: isHinglish
      ? `${topic} Pe Views Nahi Aate? Ye Karo`
      : `Struggling with ${topic} Views? Do This`,
    body: isHinglish
      ? `Hazaron creators roz content banate hain but views kam aate hain. Problem content nahi hai — strategy hai. Ye 3 mistakes sab karte hain aur kaise fix kare wo yahan hai...`
      : `Thousands of creators make content daily but get few views. The problem isn't content — it's strategy. These 3 mistakes everyone makes and how to fix them are right here...`,
    cta: isHinglish
      ? 'Mistakes Fix Karo'
      : 'Fix Your Mistakes',
    target_audience: isHinglish
      ? 'Frustrated creators jo consistent views nahi pa rahe'
      : 'Frustrated creators who are not getting consistent views',
    estimated_ctr: '5.8%',
  };

  const urgency: AdVariation = {
    angle: 'urgency',
    headline: isHinglish
      ? `${topic} Pe Ye Trend Abhi Spiking Hai — Jaldi Karo!`
      : `This ${topic} Trend Is Spiking Now — Act Fast!`,
    body: isHinglish
      ? `Right now ${topic} pe ek trend viral ho raha hai jo next 2 weeks mein peak karega. Jo abhi content banayega wo ride karega. Late hone ka matlab lost opportunity. Ye window closing hai...`
      : `Right now a trend on ${topic} is going viral that will peak in the next 2 weeks. Those who create content now will ride the wave. Being late means lost opportunity. This window is closing...`,
    cta: isHinglish
      ? 'Abhi Shuru Karo'
      : 'Start Now',
    target_audience: isHinglish
      ? 'Action-oriented creators jo trending topics capitalize karte hain'
      : 'Action-oriented creators who capitalize on trending topics',
    estimated_ctr: '6.1%',
  };

  return [curiosity, painPoint, urgency];
}

// --- Creative Guidelines ---
function generateCreativeGuidelines(topic: string, category: string, isHinglish: boolean): CreativeGuidelines {
  const thumbnailByCategory: Record<string, CreativeGuidelines['thumbnail']> = {
    ai: {
      primary_color: '#FF6B35 (Orange — curiosity & urgency trigger)',
      text_style: isHinglish ? 'Bold, uppercase, 3-4 words max. White text with dark outline for readability. Hindi/Hinglish text performs better in India.' : 'Bold, uppercase, 3-4 words max. White text with dark outline for readability. Hindi/Hinglish text performs better in India.',
      layout: isHinglish ? 'Face left 40% + text/screenshot right 60%. Split composition creates visual tension. Arrow pointing at tool/screen draws eye.' : 'Face left 40% + text/screenshot right 60%. Split composition creates visual tension. Arrow pointing at tool/screen draws eye.',
      emotion: isHinglish ? 'Surprised/shocked face — mouth open, eyes wide. Ye expression CTR 40% tak badha deta hai compared to neutral face.' : 'Surprised/shocked face — mouth open, eyes wide. This expression can increase CTR by up to 40% compared to neutral face.',
      example_prompt: isHinglish ? `Thumbnail: Dark gradient background, left side creator with shocked expression pointing right, right side shows AI tool interface with glowing orange "5 AI TOOLS" text overlay, subtle arrow directing gaze toward tool screenshot, slight 3D depth effect` : `Thumbnail: Dark gradient background, left side creator with shocked expression pointing right, right side shows AI tool interface with glowing orange "5 AI TOOLS" text overlay, subtle arrow directing gaze toward tool screenshot, slight 3D depth effect`,
    },
    fashion: {
      primary_color: '#E91E63 (Pink — fashion & lifestyle associations)',
      text_style: isHinglish ? 'Sleek font, lowercase mix for premium feel. Max 3 words. Price/budget text always in contrasting color.' : 'Sleek font, lowercase mix for premium feel. Max 3 words. Price/budget text always in contrasting color.',
      layout: isHinglish ? 'Full outfit center frame + price tag overlay bottom right. Before/after split for transformation content.' : 'Full outfit center frame + price tag overlay bottom right. Before/after split for transformation content.',
      emotion: isHinglish ? 'Confident smile with slight head tilt — aspirational but approachable.' : 'Confident smile with slight head tilt — aspirational but approachable.',
      example_prompt: isHinglish ? `Thumbnail: Clean white/light background, creator wearing full outfit center, "₹500" text in bold pink bottom-right corner, subtle sparkle effect near accessories, outfit tag with brand name overlay` : `Thumbnail: Clean white/light background, creator wearing full outfit center, "₹500" text in bold pink bottom-right corner, subtle sparkle effect near accessories, outfit tag with brand name overlay`,
    },
    food: {
      primary_color: '#FF9800 (Warm orange — appetite stimulation)',
      text_style: isHinglish ? 'Rounded bold font, friendly feel. "EASY" or time duration prominently. Recipe name in smaller text below.' : 'Rounded bold font, friendly feel. "EASY" or time duration prominently. Recipe name in smaller text below.',
      layout: isHinglish ? 'Dish close-up 70% frame, top-down angle. Steam/melt effect for visual appeal. Face small corner for personal touch.' : 'Dish close-up 70% frame, top-down angle. Steam/melt effect for visual appeal. Face small corner for personal touch.',
      emotion: isHinglish ? 'Eyes closed enjoyment face while tasting — triggers desire response.' : 'Eyes closed enjoyment face while tasting — triggers desire response.',
      example_prompt: isHinglish ? `Thumbnail: Steaming dish center frame, cheese pull/sizzle effect highlighted, "5 MIN" in bold orange text top-left, creator tasting with enjoyment expression small bottom-right corner, warm lighting tones` : `Thumbnail: Steaming dish center frame, cheese pull/sizzle effect highlighted, "5 MIN" in bold orange text top-left, creator tasting with enjoyment expression small bottom-right corner, warm lighting tones`,
    },
    default: {
      primary_color: '#1A535C (Teal — trust & professionalism)',
      text_style: isHinglish ? 'Bold uppercase, 2-4 words maximum. High contrast against background. Number-based hooks work well (e.g., "5 SECRETS").' : 'Bold uppercase, 2-4 words maximum. High contrast against background. Number-based hooks work well (e.g., "5 SECRETS").',
      layout: isHinglish ? 'Subject left 40%, text/graphic right 60%. Rule of thirds composition. Negative space prevents visual overload.' : 'Subject left 40%, text/graphic right 60%. Rule of thirds composition. Negative space prevents visual overload.',
      emotion: isHinglish ? 'Authoritative yet approachable — slight smile with direct eye contact creates trust.' : 'Authoritative yet approachable — slight smile with direct eye contact creates trust.',
      example_prompt: isHinglish ? `Thumbnail: Professional gradient background, creator with confident expression left side, bold "${topic.toUpperCase()}" text with glow effect right side, subtle geometric accents, clean modern layout` : `Thumbnail: Professional gradient background, creator with confident expression left side, bold "${topic.toUpperCase()}" text with glow effect right side, subtle geometric accents, clean modern layout`,
    },
  };

  const videoStyleByCategory: Record<string, CreativeGuidelines['video_style']> = {
    ai: {
      pacing: isHinglish ? 'Fast cuts har 3-5 seconds. Screen recordings accelerated. Talking head sections concise (max 10s per point).' : 'Fast cuts every 3-5 seconds. Screen recordings accelerated. Talking head sections concise (max 10s per point).',
      tone: isHinglish ? 'Enthusiastic expert friend — knowledgeable but not preachy. "Mera experience" personal touch adds trust.' : 'Enthusiastic expert friend — knowledgeable but not preachy. "My experience" personal touch adds trust.',
      opening_style: isHinglish ? 'Direct question to camera + tool demo playing simultaneously. Split screen pattern establishes value immediately.' : 'Direct question to camera + tool demo playing simultaneously. Split screen pattern establishes value immediately.',
      editing_pattern: isHinglish ? 'Jump cuts + zooms on key moments + text overlays for every claim. Sound effects for transitions (whoosh, pop). Countdown numbers build urgency.' : 'Jump cuts + zooms on key moments + text overlays for every claim. Sound effects for transitions (whoosh, pop). Countdown numbers build urgency.',
      music_suggestion: isHinglish ? 'Upbeat lo-fi or electronic — not overpowering. No copyright issues. Subtle bass drops on key moments.' : 'Upbeat lo-fi or electronic — not overpowering. No copyright issues. Subtle bass drops on key moments.',
    },
    default: {
      pacing: isHinglish ? 'Dynamic pacing: fast opening, measured middle, energetic close. Visual change every 3-5 seconds maintains attention.' : 'Dynamic pacing: fast opening, measured middle, energetic close. Visual change every 3-5 seconds maintains attention.',
      tone: isHinglish ? 'Conversational aur relatable — jaise dost se baat kar rahe ho. Avoid lecture tone. Personal anecdotes build connection.' : 'Conversational and relatable — like talking to a friend. Avoid lecture tone. Personal anecdotes build connection.',
      opening_style: isHinglish ? 'Hook within first 1.5 seconds — visual or verbal pattern interrupt. Start mid-action, never with intro/logo.' : 'Hook within first 1.5 seconds — visual or verbal pattern interrupt. Start mid-action, never with intro/logo.',
      editing_pattern: isHinglish ? 'B-roll changes every 3-5s, text overlays at key moments, zoom effects for emphasis, sound effects for transitions, subtitles always on.' : 'B-roll changes every 3-5s, text overlays at key moments, zoom effects for emphasis, sound effects for transitions, subtitles always on.',
      music_suggestion: isHinglish ? 'Trending audio clips (15-30s), genre matching content energy. Lower volume under voiceover. Always check copyright.' : 'Trending audio clips (15-30s), genre matching content energy. Lower volume under voiceover. Always check copyright.',
    },
  };

  return {
    thumbnail: thumbnailByCategory[category] || thumbnailByCategory.default,
    video_style: videoStyleByCategory[category] || videoStyleByCategory.default,
  };
}

// --- Variant Generators ---

function generateVariant(type: 'safe' | 'creative' | 'high-growth', topic: string, category: string, isHinglish: boolean): Variant {
  // Build variant content based on type and category
  const hook = getHook(type, category, topic, isHinglish);
  const body = getBody(type, category, topic, isHinglish);
  const cta = getCta(type, category, isHinglish);
  const reasoning = getReasoning(type, category, isHinglish);

  const visualTemplates: Record<string, string[]> = {
    ai: ['Screen recordings with tool demos', 'Before/after productivity comparison', 'Text overlays with tool names', 'Reaction shots while testing'],
    fashion: ['Mirror shots showing full outfits', 'Slow reveals of each look', 'Accessory close-ups', 'Before/after styling comparison'],
    food: ['Overhead cooking shots', 'Ingredient close-ups', 'Sizzle and steam shots', 'Final dish reveal from multiple angles'],
    default: ['B-roll matching narrative beats', 'Text overlays at key moments', 'Reaction/emotion shots', 'Product/demo close-ups'],
  };

  const cameraTemplates: Record<string, string[]> = {
    ai: ['Eye level — friendly conversational feel', 'Screen close-ups for tool demos', 'Side angle for variety'],
    fashion: ['Full body mirror shot', 'Close-ups of fabric/details', '360 spin for complete view'],
    food: ['Overhead shot for cooking process', 'Close-up for texture detail', 'Low angle for hero shot of final dish'],
    default: ['Front facing — personal connection', 'Side angle for variety', 'Close-up for emphasis moments'],
  };

  const lightingTemplates: Record<string, string[]> = {
    ai: ['Natural light near window', 'Soft light on face, no glare on screen', 'Ring light optional'],
    fashion: ['Soft natural light for accurate colors', 'Avoid harsh shadows on fabric', 'Even lighting head to toe'],
    food: ['Bright natural light from window', 'Warm tones for cozy feel', 'Dramatic side light for final dish'],
    default: ['Even natural light for clarity', 'Soft shadows for depth', 'Consistent lighting throughout'],
  };

  const thumbnailTemplates: Record<string, Record<string, string>> = {
    ai: { safe: 'Bold "5 AI TOOLS" text, surprised face, tool screenshots, bright orange background', creative: 'Before/after split, "7 DAYS" countdown text, transformation face', 'high-growth': 'Dark mysterious background, spotlight on face, "SECRET" text with lock icon' },
    fashion: { safe: 'Multiple outfits in grid, budget text, transformation vibe', creative: 'One item center, multiple options radiating out, "10 WAYS" text', 'high-growth': 'Celebrity vs recreation side by side, price comparison, shocked face' },
    food: { safe: 'Dish close-up, "EASY" text, ingredients around plate', creative: 'Dish with question mark, mystery element blurred, curious face', 'high-growth': 'Budget breakdown overlay, challenge text, determined expression' },
    tech: { safe: 'Phone with feature highlight, "HIDDEN" text, shocked face', creative: 'Two devices side by side, VS text, comparison', 'high-growth': 'Cross on product, "DONT BUY" text, warning signs' },
    travel: { safe: 'Beautiful destination, budget text, excited face', creative: 'Mysterious location, question mark, curious face', 'high-growth': 'Adventure silhouette, challenge elements, mixed expression' },
    fitness: { safe: 'Workout poses, "NO GYM" text, energized look', creative: '"7 DAYS" text, calendar, determination face', 'high-growth': 'Cross on exercise, "STOP" text, concerned face' },
    music: { safe: 'Vibrant colors, trend reference, dance pose', creative: 'Multiple versions, "TWIST" text, creative visuals', 'high-growth': 'Sound wave visual, original indicator, artistic style' },
    finance: { safe: 'Money graphics, "START" text, confident face', creative: 'Chart comparison, "VS" text, analytical vibe', 'high-growth': 'Warning symbol, "SECRET" text, mysterious feel' },
    beauty: { safe: 'Product lineup, "BEST" text, glowing skin', creative: 'Before/after split, transformation reveal', 'high-growth': 'Dupe comparison, price tags, shocked face' },
    education: { safe: 'Book/laptop, "TOP" text, focused expression', creative: 'Study timeline, "JOURNEY" text, transformation', 'high-growth': 'Myth busting, "STOP" text, authoritative' },
    default: { safe: 'Numbered list format, surprised face, bright colors', creative: 'Before/after moments, journey timeline, personal transformation', 'high-growth': 'Warning symbols, bold claim, mystery reveal, dramatic lighting' },
  };

  return {
    type,
    reasoning,
    script: { hook, body, cta },
    visuals: visualTemplates[category] || visualTemplates.default,
    shooting_guide: {
      camera_angles: cameraTemplates[category] || cameraTemplates.default,
      lighting_tips: lightingTemplates[category] || lightingTemplates.default,
    },
    thumbnail_concept: (thumbnailTemplates[category] || thumbnailTemplates.default)[type],
  };
}

// --- Helper functions for variant content ---

function getHook(type: 'safe' | 'creative' | 'high-growth', category: string, topic: string, isH: boolean): string {
  const hooks: Record<string, Record<string, string>> = {
    ai: { safe: isH ? 'Kya tum abhi bhi sab manually kar rahe ho?' : 'Are you still doing everything manually?', creative: isH ? 'Experiment kiya aur result shocking tha...' : 'I ran an experiment and the result was shocking...', 'high-growth': isH ? 'Ye tools free hain but koi nahi jaanta...' : 'These tools are free but no one knows about them...' },
    fashion: { safe: isH ? 'Budget mein stylish kaise dikho?' : 'How to look stylish on a budget?', creative: isH ? 'Ek jacket se 10 different looks!' : '10 different looks from one jacket!', 'high-growth': isH ? 'Celebrity outfit ₹500 mein recreate!' : 'Recreate celebrity outfit in ₹500!' },
    food: { safe: isH ? '5 minute mein restaurant style dish!' : 'Restaurant style dish in 5 minutes!', creative: isH ? 'Isme ye add karo — taste badal jayega!' : 'Add this — taste will transform!', 'high-growth': isH ? 'Khana challenge: Sirf ₹100 mein gourmet meal!' : 'Food challenge: Gourmet meal in only ₹100!' },
    tech: { safe: isH ? 'Phone mein ye hidden feature hai pata hai?' : 'Do you know this hidden feature in your phone?', creative: isH ? 'Budget vs Flagship — worth it?' : 'Budget vs Flagship — worth it?', 'high-growth': isH ? 'Stop buying this — biggest tech mistake!' : 'Stop buying this — biggest tech mistake!' },
    travel: { safe: isH ? '₹10,000 mein 3 din ka trip!' : '3-day trip in ₹10K!', creative: isH ? 'Ye jagah guide nahi batate — underrated!' : 'Guides do not show this place — underrated!', 'high-growth': isH ? 'Solo trip challenge — kya tum kar paoge?' : 'Solo trip challenge — can you do it?' },
    fitness: { safe: isH ? 'Gym jaaye bina ghar pe fit ho!' : 'Get fit at home without gym!', creative: isH ? '7-day transformation challenge shuru!' : 'Starting 7-day transformation challenge!', 'high-growth': isH ? 'Ye exercise FAALTU hai — kyu karte ho?' : 'This exercise is USELESS — why do you do it?' },
    music: { safe: isH ? 'Ye trend chal raha hai — tum bhi karo!' : 'This is trending — you do it too!', creative: isH ? 'Ispe normal log nahi dare — maine kiya!' : 'No one dares on this — I did it!', 'high-growth': isH ? 'Ye sound main banaya — ab trend bana do!' : 'I created this sound — now make it trend!' },
    finance: { safe: isH ? '₹500 se invest shuru karo!' : 'Start investing with ₹500!', creative: isH ? 'Mutual fund vs FD — kya better hai?' : 'Mutual fund vs FD — which is better?', 'high-growth': isH ? 'Ye financial mistake sab karte hain!' : 'Everyone makes this financial mistake!' },
    beauty: { safe: isH ? '5 min mein flawless skin!' : 'Flawless skin in 5 minutes!', creative: isH ? 'Drugstore dupes luxury ke!' : 'Drugstore dupes for luxury products!', 'high-growth': isH ? 'Ye skincare product FAKE hai!' : 'This skincare product is FAKE!' },
    education: { safe: isH ? 'Padhai ka secret jo topper jaante!' : 'Study secret only toppers know!', creative: isH ? '10x faster learn kaise kare!' : 'How to learn 10x faster!', 'high-growth': isH ? 'Ye study method bilkul galat hai!' : 'This study method is completely wrong!' },
    default: { safe: isH ? topic + ' ke baare mein ye pata ni tha!' : 'Things about ' + topic + ' you did not know!', creative: isH ? topic + ' ne meri life badal di!' : topic + ' changed my life!', 'high-growth': isH ? topic + ' pe sab galat sochte hain!' : 'Everyone is wrong about ' + topic + '!' },
  };
  return (hooks[category] || hooks.default)[type];
}

function getBody(type: 'safe' | 'creative' | 'high-growth', category: string, topic: string, isH: boolean): string {
  const bodies: Record<string, Record<string, string>> = {
    ai: {
      safe: isH ? 'Aaj main tumhe 5 such AI tools bataunga jo tumhari life easy kar denge. ' + topic + ' ke liye specifically ye helpful hai — free hain aur daily use ke liye perfect.' : 'Today I will show you 5 AI tools that will change your life. Specifically for ' + topic + ', these are incredibly helpful — they are free and perfect for daily use.',
      creative: isH ? 'Maine 7 din tak sirf ' + topic + ' ke liye AI tools use kiye. Day 1 se Day 7 tak ka journey — meri productivity 3x ho gayi. Pehle doubt tha, ab main convinced hun.' : 'I used only AI tools for ' + topic + ' for 7 days straight. My Day 1 to Day 7 journey — my productivity went 3x. First I had doubts, now I am convinced.',
      'high-growth': isH ? topic + ' ke liye jo hidden gems hain, top creators use karte hain but batate nahi. Aaj main reveal karunga wo secrets jo tumhe edge denge competitors pe — ye tools industry change kar rahe hain.' : 'The hidden gems for ' + topic + ' — top creators use them but never share. Today I will reveal the secrets that give you an edge over competitors — these tools are changing the industry.',
    },
    fashion: {
      safe: isH ? topic + ' ke liye 5 budget-friendly outfit ideas jo expensive lagengi but sasti hain. Mix aur match karke infinite looks banao.' : '5 budget-friendly outfit ideas for ' + topic + ' that look expensive but are affordable. Mix and match to create infinite looks.',
      creative: isH ? topic + ' ke liye main dikhaunga kaise ek simple piece se kabhi repeat-without-looking outfit bana sakte ho. Styling hacks jo koi nahi batata.' : 'For ' + topic + ', I will show how to create never-repeat looks from one simple piece. Styling hacks no one shares.',
      'high-growth': isH ? topic + ' inspired look maine budget version mein banaya. Celebrity ne ₹50,000 ka pehna, maine ₹500 mein same vibe create ki.' : topic + ' inspired look I created on budget. They wore ₹50,000, I created the same vibe for ₹500.',
    },
    food: {
      safe: isH ? topic + ' ke liye super easy recipe jo anyone can make. Ghar pe banao, paise bachao, taste enjoy karo.' : 'Super easy recipe for ' + topic + ' anyone can make. Make at home, save money, enjoy the taste.',
      creative: isH ? topic + ' mein ek secret ingredient jo maine discover kiya. Traditional recipe mein ye twist try karo, results amazing honge.' : 'A secret ingredient I discovered for ' + topic + '. Try this twist in the traditional recipe, results will be amazing.',
      'high-growth': isH ? topic + ' ke liye challenge — gourmet meal in ₹100 budget. Kya hoga result? Watch the video.' : 'Challenge for ' + topic + ' — gourmet meal in ₹100 budget. What will happen? Watch the video.',
    },
    default: {
      safe: isH ? 'Aaj main tumhe ' + topic + ' ke baare mein 5 amazing facts bataunga jo surprise karenge. Ye information useful aur interesting dono hai.' : 'Today I will share 5 amazing facts about ' + topic + ' that will surprise you. This information is both useful and interesting.',
      creative: isH ? 'Mera ' + topic + ' se experience kaisa raha. Real stories, genuine struggles, aur practical solutions. Ye journey tumhare liye helpful hogi.' : 'My experience with ' + topic + '. Real stories, genuine struggles, and practical solutions. This journey will be helpful for you.',
      'high-growth': isH ? topic + ' ke baare mein popular misconceptions aur actual reality. Data aur facts se proof jo sabko chowk denge.' : 'Popular misconceptions about ' + topic + ' and actual reality. Proof with data and facts that will shock everyone.',
    },
  };
  const cat = bodies[category] ? category : 'default';
  return bodies[cat][type];
}

function getCta(type: 'safe' | 'creative' | 'high-growth', category: string, isH: boolean): string {
  const ctas: Record<string, Record<string, string>> = {
    ai: { safe: isH ? 'Follow karo aur comment mein batao kaunsa tool try karoge!' : 'Follow and comment which tool you will try!', creative: isH ? 'Save karo ye video aur future reference ke liye rakho!' : 'Save this video for future reference!', 'high-growth': isH ? 'Like aur share karo — iski value samajhne walo ko hi dena!' : 'Like and share — give it only to those who understand its value!' },
    default: { safe: isH ? 'Like aur follow karo for more!' : 'Like and follow for more!', creative: isH ? 'Comment mein apna experience share karo!' : 'Share your experience in comments!', 'high-growth': isH ? 'Share karo — awareness failao!' : 'Share — spread awareness!' },
  };
  return (ctas[category] || ctas.default)[type];
}

function getReasoning(type: 'safe' | 'creative' | 'high-growth', category: string, isH: boolean): string {
  const reasons: Record<string, Record<string, string>> = {
    ai: { safe: isH ? 'Tested format — listicles aur tools ke topic se engagement consistently acha milta hai. Low risk, reliable performer.' : 'Tested format — listicles and tools topics consistently get great engagement. Low risk, reliable performer.', creative: isH ? 'Story-based approach curiosity create karta hai. Personal journey sharing se audience connect strong hota hai — trust aur engagement dono badhte hain.' : 'Story-based approach creates curiosity. Personal journey sharing builds strong audience connection — both trust and engagement increase.', 'high-growth': isH ? 'Mystery aur exclusivity angle FOMO create karta hai. "Secrets" content jaldi viral hota hai — shares aur saves dono high aate hain.' : 'Mystery and exclusivity angle creates FOMO. "Secrets" content goes viral quickly — both shares and saves come in high.' },
    default: { safe: isH ? 'Proven format jo broad audience ko appeal karta hai. Clear structure easily digestible hai.' : 'Proven format that appeals to broad audience. Clear structure is easily digestible.', creative: isH ? 'Story-driven approach emotional connection banata hai. Personal touches engagement badhate hain.' : 'Story-driven approach builds emotional connection. Personal touches increase engagement.', 'high-growth': isH ? 'Controversial aur provocative angle shares aur discussions trigger karta hai.' : 'Controversial and provocative angle triggers shares and discussions.' },
  };
  return (reasons[category] || reasons.default)[type];
}

// --- Workflow Steps (simulating agentic process) ---
function generateWorkflowSteps(isHinglish: boolean): string[] {
  return isHinglish
    ? [
        'Scanning viral databases...',
        'Extracting competitor transcripts & metrics...',
        'Deconstructing hook patterns & pacing...',
        'Analyzing thumbnail design trends...',
        'Reverse engineering ad strategies...',
        'Generating high-retention scripts...',
        'Creating ad copy variations...',
        'Building creative guidelines...',
      ]
    : [
        'Scanning viral databases...',
        'Extracting competitor transcripts & metrics...',
        'Deconstructing hook patterns & pacing...',
        'Analyzing thumbnail design trends...',
        'Reverse engineering ad strategies...',
        'Generating high-retention scripts...',
        'Creating ad copy variations...',
        'Building creative guidelines...',
      ];
}

// --- Main Generator ---
function generateContentForTopic(topic: string, language: 'english' | 'hinglish'): MockResult {
  const isHinglish = language === 'hinglish';
  const category = detectCategory(topic);
  const freshness = getFreshness(category);

  return {
    trend_freshness: freshness,
    variants: [
      generateVariant('safe', topic, category, isHinglish),
      generateVariant('creative', topic, category, isHinglish),
      generateVariant('high-growth', topic, category, isHinglish),
    ],
    ad_variations: generateAdVariations(topic, category, isHinglish),
    creative_guidelines: generateCreativeGuidelines(topic, category, isHinglish),
    content_deconstruction: generateDeconstruction(topic, category, isHinglish),
    competitive_analysis: generateCompetitiveAnalysis(topic, category, isHinglish),
    workflow_steps: generateWorkflowSteps(isHinglish),
  };
}

// --- Public API ---

export type {
  AdVariation,
  CreativeGuidelines,
  ContentDeconstruction,
  CompetitiveAnalysis,
  Variant,
  MockResult,
};

export function generateMockResult(topic: string, _platform: string, language: 'english' | 'hinglish'): MockResult {
  return generateContentForTopic(topic, language);
}

export async function generateMockResultAsync(
  topic: string,
  _platform: string,
  language: 'english' | 'hinglish'
): Promise<MockResult> {
  // Simulate multi-step agentic delay (4.5 seconds total for richer output)
  await new Promise((resolve) => setTimeout(resolve, 4500));
  return generateContentForTopic(topic, language);
}
