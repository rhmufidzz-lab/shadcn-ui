import { useState, useEffect } from 'react';
import EnhancedHeader from '@/components/EnhancedHeader';
import BannerCarousel from '@/components/BannerCarousel';
import PublisherSlider from '@/components/PublisherSlider';
import LibrarySection from '@/components/LibrarySection';
import BookCard from '@/components/BookCard';
import BookDetail from '@/pages/BookDetail';
import SearchResults from '@/pages/SearchResults';
import { books, publishers, genres } from '@/lib/data';
import { Currency } from '@/lib/currency';
import { Book } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';

type ViewMode = 'home' | 'search' | 'book-detail';

export default function Index() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [language, setLanguage] = useState('ar'); // Default to Arabic
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [searchCriteria, setSearchCriteria] = useState<{
    query?: string;
    publisherId?: string;
    genreId?: string;
  }>({});
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Handle scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePublisherClick = (publisherId: string) => {
    setSearchCriteria({ publisherId });
    setViewMode('search');
  };

  const handleGenreClick = (genreId: string) => {
    setSearchCriteria({ genreId });
    setViewMode('search');
  };

  const handleBookClick = (bookId: string) => {
    const book = books.find(b => b.id === bookId);
    if (book) {
      setSelectedBook(book);
      setViewMode('book-detail');
    }
  };

  const handleSearch = (query: string) => {
    setSearchCriteria({ query });
    setViewMode('search');
  };

  const handleBackToHome = () => {
    setViewMode('home');
    setSelectedBook(null);
    setSearchCriteria({});
  };

  // Show search results page
  if (viewMode === 'search') {
    return (
      <SearchResults
        currency={currency}
        setCurrency={setCurrency}
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchCriteria.query}
        publisherId={searchCriteria.publisherId}
        genreId={searchCriteria.genreId}
        onBack={handleBackToHome}
        onBookClick={handleBookClick}
        onPublisherSelect={handlePublisherClick}
        onGenreSelect={handleGenreClick}
        onSearch={handleSearch}
      />
    );
  }

  // Show book detail page
  if (viewMode === 'book-detail' && selectedBook) {
    return (
      <BookDetail
        book={selectedBook}
        currency={currency}
        setCurrency={setCurrency}
        language={language}
        setLanguage={setLanguage}
        onBack={handleBackToHome}
        onBookClick={handleBookClick}
      />
    );
  }

  // Show home page
  const flashSaleBooks = books.filter(book => book.isFlashSale);
  const popularBooks = books.slice(0, 10); // Mock popular books
  const bestSellerBooks = books.filter(book => book.year >= 2023).slice(0, 10); // Mock best sellers

  return (
    <div className="min-h-screen bg-gray-50">
      <EnhancedHeader
        currency={currency}
        setCurrency={setCurrency}
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onBookSelect={handleBookClick}
        onPublisherSelect={handlePublisherClick}
        onGenreSelect={handleGenreClick}
        onSearch={handleSearch}
      />

      <BannerCarousel language={language} />

      <PublisherSlider 
        language={language} 
        onPublisherClick={handlePublisherClick}
      />

      <LibrarySection 
        language={language} 
        onGenreClick={handleGenreClick}
      />

      {/* Flash Sale Section */}
      {flashSaleBooks.length > 0 && (
        <div className="py-12 bg-gradient-to-r from-red-50 to-orange-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-red-600 mb-2 animate-pulse">
                {language === 'ar' ? '🔥 عروض خاصة 🔥' : '🔥 Flash Sale 🔥'}
              </h2>
              <p className="text-gray-600">
                {language === 'ar' ? 'عروض محدودة الوقت - لا تفوت الفرصة!' : 'Limited time offers - Don\'t miss out!'}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {flashSaleBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  currency={currency}
                  language={language}
                  onClick={handleBookClick}
                  className="transform hover:scale-105 transition-transform duration-200"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Popular Books Section */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {language === 'ar' ? '📚 الكتب الشائعة' : '📚 Popular Books'}
            </h2>
            <p className="text-gray-600">
              {language === 'ar' ? 'الكتب الأكثر طلباً من عملائنا' : 'Most requested books from our customers'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {popularBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                currency={currency}
                language={language}
                onClick={handleBookClick}
                className="hover:shadow-lg transition-shadow duration-200"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Best Sellers Section */}
      <div className="py-12 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {language === 'ar' ? '🏆 الكتب الأكثر مبيعاً' : '🏆 Best Sellers'}
            </h2>
            <p className="text-gray-600">
              {language === 'ar' ? 'الكتب الأكثر مبيعاً هذا العام' : 'Top selling books this year'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {bestSellerBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                currency={currency}
                language={language}
                onClick={handleBookClick}
                className="hover:shadow-lg transition-shadow duration-200"
              />
            ))}
          </div>
        </div>
      </div>

      {/* All Books Section */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {language === 'ar' ? '📖 جميع الكتب' : '📖 All Books'}
            </h2>
            <p className="text-gray-600">
              {language === 'ar' ? 'تصفح مجموعتنا الكاملة من الكتب الإسلامية' : 'Browse our complete collection of Islamic books'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                currency={currency}
                language={language}
                onClick={handleBookClick}
                className="hover:shadow-lg transition-shadow duration-200"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Store Info */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <img 
                  src="/assets/logo-main.png" 
                  alt="Dar Al-Imam Al-Qarafi" 
                  className="h-20 w-auto mr-3 md:h-24"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/logo.png';
                    e.currentTarget.onerror = () => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling!.style.display = 'block';
                    };
                  }}
                />
                <h3 className="text-xl font-bold" style={{display: 'none'}}>
                  {language === 'ar' ? 'دار الإمام القرافي' : 'Dar Al-Imam Al-Qarafi'}
                </h3>
              </div>
              
              <div className="space-y-3 text-blue-200">
                <p className="text-lg font-medium">
                  متجر عربي لبيع كتب التراث الإسلامي و نقوم بتوصيل مشترياتك لجميع أنحاء العالم
                </p>
                <div className="space-y-2">
                  <p><strong>{language === 'ar' ? 'ساعات العمل:' : 'Working Hours:'}</strong> 11:00 ص – 9:00 م</p>
                  <p><strong>{language === 'ar' ? 'العنوان:' : 'Address:'}</strong> جمهورية مصر العربية - القاهرة – خلف الجامع الأزهر - شارع البيطار</p>
                  <p><strong>{language === 'ar' ? 'البريد الإلكتروني:' : 'Email:'}</strong> daralamamalqrafy@gmail.com</p>
                  <p><strong>{language === 'ar' ? 'الموقع:' : 'Website:'}</strong> www.daralqarafy.com</p>
                </div>
              </div>

              {/* Enhanced Social Media Icons */}
              <div className="flex space-x-4 mt-6">
                <button
                  onClick={() => window.open('https://www.facebook.com/alamam.alqrafy.2025?mibextid=ZbWKwL', '_blank')}
                  className="w-12 h-12 bg-blue-700 hover:bg-blue-800 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <span className="text-white text-lg font-bold">f</span>
                </button>
                <button
                  onClick={() => window.open('https://www.instagram.com/darelqarafe?igsh=ejh6MHQ3bnlieTNv', '_blank')}
                  className="w-12 h-12 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 hover:opacity-80 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <span className="text-white text-sm font-bold">IG</span>
                </button>
                <button
                  onClick={() => window.open('https://wa.me/201014006053', '_blank')}
                  className="w-12 h-12 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <span className="text-white text-lg">📱</span>
                </button>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">
                {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
              </h4>
              <ul className="space-y-2 text-blue-200">
                <li><button onClick={handleBackToHome} className="hover:text-white transition-colors">{language === 'ar' ? 'الرئيسية' : 'Home'}</button></li>
                <li><button onClick={() => handleGenreClick('1')} className="hover:text-white transition-colors">{language === 'ar' ? 'الكتب' : 'Books'}</button></li>
                <li><button onClick={() => setViewMode('search')} className="hover:text-white transition-colors">{language === 'ar' ? 'دور النشر' : 'Publishers'}</button></li>
                <li><a href="#" className="hover:text-white transition-colors">{language === 'ar' ? 'اتصل بنا' : 'Contact'}</a></li>
              </ul>
            </div>
            
            {/* Categories */}
            <div>
              <h4 className="font-semibold mb-4">
                {language === 'ar' ? 'الأقسام' : 'Categories'}
              </h4>
              <ul className="space-y-2 text-blue-200">
                <li><button onClick={() => handleGenreClick('1')} className="hover:text-white transition-colors">{language === 'ar' ? 'الحديث' : 'Hadith'}</button></li>
                <li><button onClick={() => handleGenreClick('2')} className="hover:text-white transition-colors">{language === 'ar' ? 'التفسير' : 'Tafsir'}</button></li>
                <li><button onClick={() => handleGenreClick('5')} className="hover:text-white transition-colors">{language === 'ar' ? 'الفقه' : 'Fiqh'}</button></li>
                <li><button onClick={() => handleGenreClick('4')} className="hover:text-white transition-colors">{language === 'ar' ? 'العقيدة' : 'Creed'}</button></li>
              </ul>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="border-t border-blue-800 mt-8 pt-8">
            <h4 className="font-semibold mb-4 text-center">
              {language === 'ar' ? 'طرق الدفع' : 'Payment Methods'}
            </h4>
            <div className="flex flex-wrap justify-center items-center gap-6">
              <img src="/assets/payment-methods.png" alt="Payment Methods" className="h-12 bg-white rounded px-3 py-2" />
              <img src="/assets/vodafone-cash-new.png" alt="Vodafone Cash" className="h-12 bg-white rounded px-3 py-2" />
              <img src="/assets/instapay-new.png" alt="InstaPay" className="h-12 bg-white rounded px-3 py-2" />
            </div>
          </div>
          
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200">
            <p>&copy; 2025 {language === 'ar' ? 'دار الإمام القرافي' : 'Dar Al-Imam Al-Qarafi'}. {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.</p>
            <p className="mt-2 text-sm">
              {language === 'ar' ? 'تم تطوير الموقع بواسطة نظام إدارة المحتوى المتقدم' : 'Website developed with advanced content management system'}
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200"
          size="sm"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
}