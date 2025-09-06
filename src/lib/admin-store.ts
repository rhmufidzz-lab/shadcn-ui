import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase, isSupabaseConfigured } from './supabase';
import { Book, Publisher, Genre, Banner } from './data';

interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: string;
}

interface Order {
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
}

interface AdminState {
  // Auth
  isAuthenticated: boolean;
  user: AdminUser | null;
  
  // Data
  books: Book[];
  publishers: Publisher[];
  genres: Genre[];
  banners: Banner[];
  orders: Order[];
  
  // Loading states
  loading: {
    books: boolean;
    publishers: boolean;
    genres: boolean;
    banners: boolean;
    orders: boolean;
  };
  
  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  initializeAuth: () => void;
  
  // Data actions
  fetchBooks: () => Promise<void>;
  fetchPublishers: () => Promise<void>;
  fetchGenres: () => Promise<void>;
  fetchBanners: () => Promise<void>;
  fetchOrders: () => Promise<void>;
  
  // CRUD operations
  addBook: (book: Omit<Book, 'id'>) => Promise<void>;
  updateBook: (id: string, book: Partial<Book>) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
  
  addPublisher: (publisher: Omit<Publisher, 'id'>) => Promise<void>;
  updatePublisher: (id: string, publisher: Partial<Publisher>) => Promise<void>;
  deletePublisher: (id: string) => Promise<void>;
  
  addGenre: (genre: Omit<Genre, 'id'>) => Promise<void>;
  updateGenre: (id: string, genre: Partial<Genre>) => Promise<void>;
  deleteGenre: (id: string) => Promise<void>;
  
  addBanner: (banner: Omit<Banner, 'id'>) => Promise<void>;
  updateBanner: (id: string, banner: Partial<Banner>) => Promise<void>;
  deleteBanner: (id: string) => Promise<void>;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      // Initial state
      isAuthenticated: false,
      user: null,
      books: [],
      publishers: [],
      genres: [],
      banners: [],
      orders: [],
      loading: {
        books: false,
        publishers: false,
        genres: false,
        banners: false,
        orders: false,
      },

      // Auth actions
      login: async (email: string, password: string) => {
        // For demo purposes, use simple auth
        if (email === 'admin@daralqarafy.com' && password === 'admin123') {
          const user = {
            id: '1',
            email: 'admin@daralqarafy.com',
            full_name: 'Admin User',
            role: 'admin'
          };
          set({ isAuthenticated: true, user });
          return true;
        }
        
        // Try Supabase auth if configured
        if (isSupabaseConfigured()) {
          try {
            const { data, error } = await supabase.auth.signInWithPassword({
              email,
              password,
            });
            
            if (error) throw error;
            
            if (data.user) {
              const user = {
                id: data.user.id,
                email: data.user.email || '',
                full_name: data.user.user_metadata?.full_name || 'Admin',
                role: 'admin'
              };
              set({ isAuthenticated: true, user });
              return true;
            }
          } catch (error) {
            console.error('Supabase auth error:', error);
          }
        }
        
        return false;
      },

      logout: () => {
        if (isSupabaseConfigured()) {
          supabase.auth.signOut();
        }
        set({ isAuthenticated: false, user: null });
      },

      initializeAuth: () => {
        if (isSupabaseConfigured()) {
          supabase.auth.onAuthStateChange((event, session) => {
            if (session?.user) {
              const user = {
                id: session.user.id,
                email: session.user.email || '',
                full_name: session.user.user_metadata?.full_name || 'Admin',
                role: 'admin'
              };
              set({ isAuthenticated: true, user });
            } else {
              set({ isAuthenticated: false, user: null });
            }
          });
        }
      },

      // Data fetching
      fetchBooks: async () => {
        set((state) => ({ loading: { ...state.loading, books: true } }));
        
        try {
          if (isSupabaseConfigured()) {
            const { data, error } = await supabase
              .from('books')
              .select('*')
              .order('created_at', { ascending: false });
            
            if (error) throw error;
            
            // Transform data to match Book interface
            const books = data?.map((book: {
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
            }) => ({
              id: book.id,
              title: book.title,
              titleAr: book.title_ar,
              author: book.author,
              authorAr: book.author_ar,
              muhaqqiq: book.muhaqqiq,
              muhaqqiqAr: book.muhaqqiq_ar,
              publisher: book.publisher_id, // Will need to resolve this
              publisherAr: book.publisher_id,
              genre: book.genre_id,
              genreAr: book.genre_id,
              year: book.year,
              edition: book.edition,
              volumes: book.volumes,
              pages: book.pages,
              coverType: book.cover_type,
              paperType: book.paper_type,
              paperColor: book.paper_color,
              size: book.size,
              weight: book.weight,
              priceUSD: book.price_usd,
              isFlashSale: book.is_flash_sale,
              discount: book.discount,
              image: book.image_url || '/images/DefaultBookCover.jpg',
              description: book.description || '',
              descriptionAr: book.description_ar || '',
            })) || [];
            
            set({ books });
          } else {
            // Fallback to localStorage or mock data
            const { books } = await import('./data');
            set({ books });
          }
        } catch (error) {
          console.error('Error fetching books:', error);
          // Fallback to mock data
          const { books } = await import('./data');
          set({ books });
        } finally {
          set((state) => ({ loading: { ...state.loading, books: false } }));
        }
      },

      fetchPublishers: async () => {
        set((state) => ({ loading: { ...state.loading, publishers: true } }));
        
        try {
          if (isSupabaseConfigured()) {
            const { data, error } = await supabase
              .from('publishers')
              .select('*')
              .order('name');
            
            if (error) throw error;
            
            const publishers = data?.map((pub: {
              id: string;
              name: string;
              name_ar: string;
              logo_url?: string;
              discount: number;
            }) => ({
              id: pub.id,
              name: pub.name,
              nameAr: pub.name_ar,
              logo: pub.logo_url || '/images/DefaultLogo.jpg',
              discount: pub.discount,
            })) || [];
            
            set({ publishers });
          } else {
            const { publishers } = await import('./data');
            set({ publishers });
          }
        } catch (error) {
          console.error('Error fetching publishers:', error);
          const { publishers } = await import('./data');
          set({ publishers });
        } finally {
          set((state) => ({ loading: { ...state.loading, publishers: false } }));
        }
      },

      fetchGenres: async () => {
        set((state) => ({ loading: { ...state.loading, genres: true } }));
        
        try {
          if (isSupabaseConfigured()) {
            const { data, error } = await supabase
              .from('genres')
              .select('*')
              .order('name');
            
            if (error) throw error;
            
            const genres = data?.map((genre: {
              id: string;
              name: string;
              name_ar: string;
              image_url?: string;
            }) => ({
              id: genre.id,
              name: genre.name,
              nameAr: genre.name_ar,
              image: genre.image_url || '/images/defaultgenreimage.jpg',
            })) || [];
            
            set({ genres });
          } else {
            const { genres } = await import('./data');
            set({ genres });
          }
        } catch (error) {
          console.error('Error fetching genres:', error);
          const { genres } = await import('./data');
          set({ genres });
        } finally {
          set((state) => ({ loading: { ...state.loading, genres: false } }));
        }
      },

      fetchBanners: async () => {
        set((state) => ({ loading: { ...state.loading, banners: true } }));
        
        try {
          if (isSupabaseConfigured()) {
            const { data, error } = await supabase
              .from('banners')
              .select('*')
              .eq('is_active', true)
              .order('sort_order');
            
            if (error) throw error;
            
            const banners = data?.map((banner: {
              id: string;
              title: string;
              title_ar: string;
              image_url: string;
              link_url?: string;
            }) => ({
              id: banner.id,
              image: banner.image_url,
              title: banner.title,
              titleAr: banner.title_ar,
              link: banner.link_url,
            })) || [];
            
            set({ banners });
          } else {
            const { banners } = await import('./data');
            set({ banners });
          }
        } catch (error) {
          console.error('Error fetching banners:', error);
          const { banners } = await import('./data');
          set({ banners });
        } finally {
          set((state) => ({ loading: { ...state.loading, banners: false } }));
        }
      },

      fetchOrders: async () => {
        set((state) => ({ loading: { ...state.loading, orders: true } }));
        
        try {
          if (isSupabaseConfigured()) {
            const { data, error } = await supabase
              .from('orders')
              .select(`
                *,
                order_items (
                  *,
                  books (*)
                )
              `)
              .order('created_at', { ascending: false });
            
            if (error) throw error;
            set({ orders: data || [] });
          } else {
            // Mock orders data
            set({ orders: [] });
          }
        } catch (error) {
          console.error('Error fetching orders:', error);
          set({ orders: [] });
        } finally {
          set((state) => ({ loading: { ...state.loading, orders: false } }));
        }
      },

      // CRUD operations (simplified for now)
      addBook: async (book) => {
        // Implementation for adding book
        const newBook = { ...book, id: Date.now().toString() };
        set((state) => ({ books: [newBook, ...state.books] }));
      },

      updateBook: async (id, updates) => {
        set((state) => ({
          books: state.books.map(book => 
            book.id === id ? { ...book, ...updates } : book
          )
        }));
      },

      deleteBook: async (id) => {
        set((state) => ({
          books: state.books.filter(book => book.id !== id)
        }));
      },

      addPublisher: async (publisher) => {
        const newPublisher = { ...publisher, id: Date.now().toString() };
        set((state) => ({ publishers: [newPublisher, ...state.publishers] }));
      },

      updatePublisher: async (id, updates) => {
        set((state) => ({
          publishers: state.publishers.map(pub => 
            pub.id === id ? { ...pub, ...updates } : pub
          )
        }));
      },

      deletePublisher: async (id) => {
        set((state) => ({
          publishers: state.publishers.filter(pub => pub.id !== id)
        }));
      },

      addGenre: async (genre) => {
        const newGenre = { ...genre, id: Date.now().toString() };
        set((state) => ({ genres: [newGenre, ...state.genres] }));
      },

      updateGenre: async (id, updates) => {
        set((state) => ({
          genres: state.genres.map(genre => 
            genre.id === id ? { ...genre, ...updates } : genre
          )
        }));
      },

      deleteGenre: async (id) => {
        set((state) => ({
          genres: state.genres.filter(genre => genre.id !== id)
        }));
      },

      addBanner: async (banner) => {
        const newBanner = { ...banner, id: Date.now().toString() };
        set((state) => ({ banners: [newBanner, ...state.banners] }));
      },

      updateBanner: async (id, updates) => {
        set((state) => ({
          banners: state.banners.map(banner => 
            banner.id === id ? { ...banner, ...updates } : banner
          )
        }));
      },

      deleteBanner: async (id) => {
        set((state) => ({
          banners: state.banners.filter(banner => banner.id !== id)
        }));
      },
    }),
    {
      name: 'admin-storage',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);