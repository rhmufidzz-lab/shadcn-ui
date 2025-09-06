import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      books: {
        Row: {
          id: string;
          title: string;
          title_ar: string;
          author: string;
          author_ar: string;
          muhaqqiq?: string;
          muhaqqiq_ar?: string;
          publisher_id: string;
          genre_id: string;
          year: number;
          edition: number;
          volumes: number;
          pages: number;
          cover_type: string;
          paper_type: string;
          paper_color: string;
          size: string;
          weight: number;
          price_usd: number;
          is_flash_sale: boolean;
          discount: number;
          image_url?: string;
          description?: string;
          description_ar?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['books']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['books']['Insert']>;
      };
      publishers: {
        Row: {
          id: string;
          name: string;
          name_ar: string;
          logo_url?: string;
          discount: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['publishers']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['publishers']['Insert']>;
      };
      genres: {
        Row: {
          id: string;
          name: string;
          name_ar: string;
          image_url?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['genres']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['genres']['Insert']>;
      };
      banners: {
        Row: {
          id: string;
          title: string;
          title_ar: string;
          image_url: string;
          link_url?: string;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['banners']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['banners']['Insert']>;
      };
      orders: {
        Row: {
          id: string;
          customer_name: string;
          customer_email?: string;
          customer_phone: string;
          customer_address?: string;
          total_amount: number;
          currency: string;
          status: string;
          notes?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['orders']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['orders']['Insert']>;
      };
    };
  };
}

// Helper function to check if Supabase is configured
export const isSupabaseConfigured = () => {
  return supabaseUrl && supabaseAnonKey && supabaseUrl !== '' && supabaseAnonKey !== '';
};

// Storage helpers
export const uploadImage = async (file: File, bucket: string, path: string) => {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured');
  }

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) throw error;
  return data;
};

export const getImageUrl = (bucket: string, path: string) => {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(path);

  return data.publicUrl;
};