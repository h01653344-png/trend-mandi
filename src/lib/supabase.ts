import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  credits: number;
  language_preference: 'english' | 'hinglish';
  youtube_link: string;
  instagram_link: string;
  inspiration_channel: string;
  created_at: string;
};

export type AdVariation = {
  angle: 'curiosity' | 'pain-point' | 'urgency';
  headline: string;
  body: string;
  cta: string;
  target_audience: string;
  estimated_ctr: string;
};

export type CreativeGuidelines = {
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

export type ContentDeconstruction = {
  hook_analysis: string;
  pacing_breakdown: string;
  tone_assessment: string;
  visual_storytelling: string;
  script_structure: string;
  retention_triggers: string[];
};

export type CompetitiveAnalysis = {
  top_performers: { title: string; views: string; engagement_rate: string }[];
  common_patterns: string[];
  gap_opportunities: string[];
  niche_maturity: 'emerging' | 'growing' | 'saturated';
  avg_engagement: string;
};

export type SavedIdea = {
  id: string;
  user_id: string;
  trend_topic: string;
  variant_type: 'safe' | 'creative' | 'high-growth';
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
  platform: string;
  trend_freshness: string;
  ai_reasoning: string;
  ad_variations: AdVariation[];
  creative_guidelines: CreativeGuidelines;
  competitive_analysis: CompetitiveAnalysis;
  content_deconstruction: ContentDeconstruction;
  created_at: string;
};

export type Variant = {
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
