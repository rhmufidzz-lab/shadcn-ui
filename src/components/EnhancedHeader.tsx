import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Globe, DollarSign, User, Menu, X } from 'lucide-react';
import { Currency } from '@/lib/currency';
import { Book, Publisher, Genre } from '@/lib/data';
import Cart from './Cart';
import { useCartStore } from '@/lib/cart-store';

interface EnhancedHeaderProps {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  language: string;
  setLanguage: (language: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onBookSelect: (bookId: string) => void;
  onPublisherSelect: (publisherId: string) => void;
  onGenreSelect: (genreId: string) => void;
  onSearch: (query: string) => void;
}

export default function EnhancedHeader({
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
}: EnhancedHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getTotalItems } = useCartStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const languages = {
    en: 'English',
    ar: 'العربية',
    id: 'Indonesia'
  };

  const currencies: Currency[] = ['USD', 'IDR', 'EGP'];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="hidden md:flex items-center space-x-4">
              <span>📞 +20 101 400 6053</span>
              <span>✉️ daralamamalqrafy@gmail.com</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4" />
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-auto border-0 bg-transparent text-white focus:ring-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(languages).map(([code, name]) => (
                      <SelectItem key={code} value={code}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Currency Selector */}
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4" />
                <Select value={currency} onValueChange={(value: Currency) => setCurrency(value)}>
                  <SelectTrigger className="w-auto border-0 bg-transparent text-white focus:ring-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((curr) => (
                      <SelectItem key={curr} value={curr}>
                        {curr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <img 
              src="/assets/logo-main.png" 
              alt="Dar Al-Imam Al-Qarafi" 
              className="h-12 w-auto"
              onError={(e) => {
                e.currentTarget.src = '/assets/logo.png';
                e.currentTarget.onerror = () => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling!.style.display = 'block';
                };
              }}
            />
            <div style={{display: 'none'}}>
              <h1 className="text-xl font-bold text-blue-800">
                {language === 'ar' ? 'دار الإمام القرافي' : 'Dar Al-Imam Al-Qarafi'}
              </h1>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'متجر الكتب الإسلامية' : 'Islamic Books Store'}
              </p>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="flex w-full">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="search"
                  placeholder={language === 'ar' ? 'البحث في الكتب...' : 'Search books...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border-2 border-gray-200 focus:border-blue-500 rounded-l-lg"
                />
              </div>
              <Button 
                type="submit" 
                className="bg-blue-600 hover:bg-blue-700 rounded-r-lg rounded-l-none px-6"
              >
                {language === 'ar' ? 'بحث' : 'Search'}
              </Button>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Admin Link */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open('/admin/login', '_blank')}
              className="hidden md:flex items-center space-x-2 text-gray-600 hover:text-blue-600"
            >
              <User className="h-4 w-4" />
              <span>{language === 'ar' ? 'الإدارة' : 'Admin'}</span>
            </Button>

            {/* Cart */}
            <Cart currency={currency} language={language} />

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <form onSubmit={handleSearch} className="flex">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="search"
                placeholder={language === 'ar' ? 'البحث في الكتب...' : 'Search books...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border-2 border-gray-200 focus:border-blue-500 rounded-l-lg"
              />
            </div>
            <Button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 rounded-r-lg rounded-l-none px-6"
            >
              {language === 'ar' ? 'بحث' : 'Search'}
            </Button>
          </form>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-200">
            <div className="space-y-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open('/admin/login', '_blank')}
                className="w-full justify-start text-gray-600 hover:text-blue-600"
              >
                <User className="h-4 w-4 mr-2" />
                {language === 'ar' ? 'الإدارة' : 'Admin Panel'}
              </Button>
              
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">
                  {language === 'ar' ? 'عدد العناصر في السلة:' : 'Cart Items:'}
                </span>
                <Badge variant="secondary">
                  {getTotalItems()}
                </Badge>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Navigation */}
      <div className="bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center space-x-6 text-sm">
            <button 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => onGenreSelect('1')}
            >
              {language === 'ar' ? 'الحديث الشريف' : 'Hadith'}
            </button>
            <button 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => onGenreSelect('2')}
            >
              {language === 'ar' ? 'القرآن الكريم' : 'Quran'}
            </button>
            <button 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => onGenreSelect('5')}
            >
              {language === 'ar' ? 'الفقه' : 'Fiqh'}
            </button>
            <button 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => onGenreSelect('4')}
            >
              {language === 'ar' ? 'العقيدة' : 'Creed'}
            </button>
            <button 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => onGenreSelect('3')}
            >
              {language === 'ar' ? 'التصوف' : 'Sufism'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}