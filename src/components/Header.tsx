import { useState } from 'react';
import { Search, Globe, DollarSign, Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Currency } from '@/lib/currency';
import { books, publishers, genres } from '@/lib/data';

interface HeaderProps {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  language: string;
  setLanguage: (language: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onBookSelect?: (bookId: string) => void;
  onPublisherSelect?: (publisherId: string) => void;
  onGenreSelect?: (genreId: string) => void;
  onSearch?: (query: string) => void;
}

export default function Header({
  currency,
  setCurrency,
  language,
  setLanguage,
  searchQuery,
  setSearchQuery,
  onBookSelect,
  onPublisherSelect,
  onGenreSelect,
  onSearch
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<typeof books>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [expandedPublishers, setExpandedPublishers] = useState(false);
  const [expandedGenres, setExpandedGenres] = useState(false);

  const currencies = [
    { code: 'USD' as Currency, label: 'USD ($)', flag: '🇺🇸' },
    { code: 'IDR' as Currency, label: 'IDR (Rp)', flag: '🇮🇩' },
    { code: 'EGP' as Currency, label: 'EGP (ج.م)', flag: '🇪🇬' }
  ];

  const languages = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦' },
    { code: 'id', label: 'Indonesia', flag: '🇮🇩' }
  ];

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    
    if (value.length > 1) {
      const filtered = books.filter(book => 
        book.title.toLowerCase().includes(value.toLowerCase()) ||
        book.titleAr.includes(value) ||
        book.author.toLowerCase().includes(value.toLowerCase()) ||
        book.authorAr.includes(value) ||
        book.genre.toLowerCase().includes(value.toLowerCase()) ||
        book.genreAr.includes(value)
      ).slice(0, 5);
      
      setSearchSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (bookId: string) => {
    setShowSuggestions(false);
    setSearchQuery('');
    if (onBookSelect) {
      onBookSelect(bookId);
    }
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery);
      setShowSuggestions(false);
    }
  };

  const handlePublisherClick = (publisherId: string) => {
    setIsMobileMenuOpen(false);
    if (onPublisherSelect) {
      onPublisherSelect(publisherId);
    }
  };

  const handleGenreClick = (genreId: string) => {
    setIsMobileMenuOpen(false);
    if (onGenreSelect) {
      onGenreSelect(genreId);
    }
  };

  // Close menu when clicking outside
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-blue-600 shadow-lg">
        <div className="container mx-auto px-4">
          {/* Main Header */}
          <div className="flex items-center justify-between py-4">
            {/* Logo - Made Larger */}
            <div className="flex items-center space-x-3">
              <img 
                src="/assets/logo-main.png" 
                alt="Dar Al-Imam Al-Qarafi" 
                className="h-16 w-auto md:h-20"
                onError={(e) => {
                  // Fallback to secondary logo
                  e.currentTarget.src = '/assets/logo.png';
                  e.currentTarget.onerror = () => {
                    // Final fallback to text
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling!.style.display = 'block';
                  };
                }}
              />
              <div className="text-white text-xl md:text-2xl font-bold" style={{display: 'none'}}>
                {language === 'ar' ? 'دار الإمام القرافي' : 'Dar Al-Imam Al-Qarafi'}
              </div>
            </div>

            {/* Search Bar with Controls - Desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8 items-center space-x-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder={language === 'ar' ? 'البحث عن الكتب، المؤلفين، الناشرين...' : 'Search books, authors, publishers...'}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearchSubmit()}
                  className="pl-10 pr-4 py-3 w-full text-lg bg-white border-0 focus:ring-2 focus:ring-blue-300"
                  onFocus={() => searchQuery.length > 1 && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                />
                
                {/* Search Suggestions */}
                {showSuggestions && searchSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                    {searchSuggestions.map((book) => (
                      <div
                        key={book.id}
                        className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        onClick={() => handleSuggestionClick(book.id)}
                      >
                        <div className="font-medium text-gray-800">
                          {language === 'ar' ? book.titleAr : book.title}
                        </div>
                        <div className="text-sm text-gray-600">
                          {language === 'ar' ? book.authorAr : book.author} • {language === 'ar' ? book.genreAr : book.genre}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* WhatsApp Button */}
              <Button
                variant="ghost"
                className="text-white hover:bg-blue-700 whitespace-nowrap"
                onClick={() => window.open('https://wa.me/201014006053', '_blank')}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>

              {/* Currency Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:bg-blue-700 whitespace-nowrap">
                    <DollarSign className="w-4 h-4 mr-2" />
                    {currency}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {currencies.map((curr) => (
                    <DropdownMenuItem
                      key={curr.code}
                      onClick={() => setCurrency(curr.code)}
                      className={currency === curr.code ? 'bg-blue-50' : ''}
                    >
                      <span className="mr-2">{curr.flag}</span>
                      {curr.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:bg-blue-700 whitespace-nowrap">
                    <Globe className="w-4 h-4 mr-2" />
                    {languages.find(lang => lang.code === language)?.flag}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={language === lang.code ? 'bg-blue-50' : ''}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Controls */}
            <div className="md:hidden flex items-center space-x-2">
              <Button
                variant="ghost"
                className="text-white"
                onClick={() => window.open('https://wa.me/201014006053', '_blank')}
              >
                <MessageCircle className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                className="text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder={language === 'ar' ? 'البحث...' : 'Search...'}
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearchSubmit()}
                className="pl-10 pr-4 py-3 w-full bg-white border-0"
                onFocus={() => searchQuery.length > 1 && setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              />
              
              {/* Mobile Search Suggestions */}
              {showSuggestions && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                  {searchSuggestions.map((book) => (
                    <div
                      key={book.id}
                      className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      onClick={() => handleSuggestionClick(book.id)}
                    >
                      <div className="font-medium text-gray-800 text-sm">
                        {language === 'ar' ? book.titleAr : book.title}
                      </div>
                      <div className="text-xs text-gray-600">
                        {language === 'ar' ? book.authorAr : book.author}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Mobile Currency & Language Controls */}
            <div className="flex items-center justify-center space-x-4 mt-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:bg-blue-700">
                    <DollarSign className="w-4 h-4 mr-2" />
                    {currency}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {currencies.map((curr) => (
                    <DropdownMenuItem
                      key={curr.code}
                      onClick={() => setCurrency(curr.code)}
                      className={currency === curr.code ? 'bg-blue-50' : ''}
                    >
                      <span className="mr-2">{curr.flag}</span>
                      {curr.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:bg-blue-700">
                    <Globe className="w-4 h-4 mr-2" />
                    {languages.find(lang => lang.code === language)?.flag}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={language === lang.code ? 'bg-blue-50' : ''}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Half-screen Hamburger Menu Overlay - Covers search area */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50"
          onClick={handleOverlayClick}
        >
          <div className="absolute right-0 top-0 h-full w-1/2 min-w-80 bg-blue-600 shadow-xl overflow-y-auto pt-20">
            <div className="p-6 space-y-4">
              {/* Close Button */}
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>

              {/* Navigation Links */}
              <div className="space-y-3">
                <Button variant="ghost" className="text-white hover:bg-blue-700 w-full justify-start text-left">
                  {language === 'ar' ? 'الرئيسية' : 'Home'}
                </Button>
                
                {/* Publishers with expandable list */}
                <div>
                  <Button 
                    variant="ghost" 
                    className="text-white hover:bg-blue-700 w-full justify-between text-left"
                    onClick={() => setExpandedPublishers(!expandedPublishers)}
                  >
                    {language === 'ar' ? 'دور النشر' : 'Publishers'}
                    <span className="text-lg font-bold">{expandedPublishers ? '−' : '+'}</span>
                  </Button>
                  {expandedPublishers && (
                    <div className="ml-4 mt-2 space-y-1">
                      {publishers.map((publisher) => (
                        <Button
                          key={publisher.id}
                          variant="ghost"
                          className="text-white hover:bg-blue-700 w-full justify-start text-left text-sm"
                          onClick={() => handlePublisherClick(publisher.id)}
                        >
                          {language === 'ar' ? publisher.nameAr : publisher.name}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Library Sections with expandable list */}
                <div>
                  <Button 
                    variant="ghost" 
                    className="text-white hover:bg-blue-700 w-full justify-between text-left"
                    onClick={() => setExpandedGenres(!expandedGenres)}
                  >
                    {language === 'ar' ? 'أقسام المكتبة' : 'Library Sections'}
                    <span className="text-lg font-bold">{expandedGenres ? '−' : '+'}</span>
                  </Button>
                  {expandedGenres && (
                    <div className="ml-4 mt-2 space-y-1">
                      {genres.map((genre) => (
                        <Button
                          key={genre.id}
                          variant="ghost"
                          className="text-white hover:bg-blue-700 w-full justify-start text-left text-sm"
                          onClick={() => handleGenreClick(genre.id)}
                        >
                          {language === 'ar' ? genre.nameAr : genre.name}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>

                <Button variant="ghost" className="text-white hover:bg-blue-700 w-full justify-start text-left">
                  {language === 'ar' ? 'اتصل بنا' : 'Contact'}
                </Button>
              </div>

              {/* Social Media */}
              <div className="border-t border-blue-500 pt-4">
                <p className="text-white text-sm font-medium mb-3">
                  {language === 'ar' ? 'تابعنا على' : 'Follow Us'}
                </p>
                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-blue-700 w-full justify-start"
                    onClick={() => window.open('https://www.instagram.com/darelqarafe?igsh=ejh6MHQ3bnlieTNv', '_blank')}
                  >
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white text-xs font-bold">IG</span>
                    </div>
                    Instagram
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-blue-700 w-full justify-start"
                    onClick={() => window.open('https://www.facebook.com/alamam.alqrafy.2025?mibextid=ZbWKwL', '_blank')}
                  >
                    <div className="w-6 h-6 bg-blue-700 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white text-xs font-bold">f</span>
                    </div>
                    Facebook
                  </Button>
                </div>
              </div>

              {/* WhatsApp Contacts */}
              <div className="border-t border-blue-500 pt-4">
                <p className="text-white text-sm font-medium mb-3">
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </p>
                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-blue-700 w-full justify-start text-left"
                    onClick={() => window.open('https://wa.me/201014006053', '_blank')}
                  >
                    <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    {language === 'ar' ? 'واتساب مصر' : 'WhatsApp Egypt'}
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-blue-700 w-full justify-start text-left"
                    onClick={() => window.open('https://wa.me/6285163682122', '_blank')}
                  >
                    <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    {language === 'ar' ? 'واتساب إندونيسيا' : 'WhatsApp Indonesia'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}