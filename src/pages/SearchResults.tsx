import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import BookCard from '@/components/BookCard';
import { books, publishers, genres } from '@/lib/data';
import { Currency } from '@/lib/currency';
import { Book } from '@/lib/data';

interface SearchResultsProps {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  language: string;
  setLanguage: (language: string) => void;
  searchQuery?: string;
  publisherId?: string;
  genreId?: string;
  onBack: () => void;
  onBookClick: (bookId: string) => void;
  onPublisherSelect: (publisherId: string) => void;
  onGenreSelect: (genreId: string) => void;
  onSearch: (query: string) => void;
}

export default function SearchResults({
  currency,
  setCurrency,
  language,
  setLanguage,
  searchQuery,
  publisherId,
  genreId,
  onBack,
  onBookClick,
  onPublisherSelect,
  onGenreSelect,
  onSearch
}: SearchResultsProps) {
  const [headerSearchQuery, setHeaderSearchQuery] = useState('');

  // Filter books based on criteria
  let filteredBooks = books;
  let pageTitle = '';
  let pageSubtitle = '';
  let showLogo = false;
  let logoSrc = '';

  if (searchQuery) {
    filteredBooks = books.filter(book => 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.titleAr.includes(searchQuery) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.authorAr.includes(searchQuery) ||
      book.publisher.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.publisherAr.includes(searchQuery)
    );
    pageTitle = language === 'ar' ? `نتائج البحث: "${searchQuery}"` : `Search Results: "${searchQuery}"`;
    pageSubtitle = language === 'ar' ? `${filteredBooks.length} كتاب` : `${filteredBooks.length} books`;
  } else if (publisherId) {
    const publisher = publishers.find(p => p.id === publisherId);
    if (publisher) {
      filteredBooks = books.filter(book => 
        book.publisher === publisher.name || book.publisherAr === publisher.nameAr
      );
      pageTitle = language === 'ar' ? publisher.nameAr : publisher.name;
      pageSubtitle = language === 'ar' ? `${filteredBooks.length} كتاب` : `${filteredBooks.length} books`;
      showLogo = true;
      // In a real app, this would be the actual publisher logo
      logoSrc = '/images/logo.jpg';
    }
  } else if (genreId) {
    const genre = genres.find(g => g.id === genreId);
    if (genre) {
      filteredBooks = books.filter(book => 
        book.genre === genre.name || book.genreAr === genre.nameAr
      );
      pageTitle = language === 'ar' ? genre.nameAr : genre.name;
      pageSubtitle = language === 'ar' ? `${filteredBooks.length} كتاب` : `${filteredBooks.length} books`;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currency={currency}
        setCurrency={setCurrency}
        language={language}
        setLanguage={setLanguage}
        searchQuery={headerSearchQuery}
        setSearchQuery={setHeaderSearchQuery}
        onBookSelect={onBookClick}
        onPublisherSelect={onPublisherSelect}
        onGenreSelect={onGenreSelect}
        onSearch={onSearch}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
        </Button>

        {/* Page Header */}
        <div className="flex items-center mb-8">
          {showLogo && (
            <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
              <span className="text-white font-bold text-xl">
                {pageTitle.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {pageTitle}
            </h1>
            <p className="text-gray-600">
              {pageSubtitle}
            </p>
          </div>
        </div>

        {/* Results */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                currency={currency}
                language={language}
                onClick={onBookClick}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
            </h3>
            <p className="text-gray-500">
              {language === 'ar' 
                ? 'جرب البحث بكلمات مختلفة'
                : 'Try searching with different keywords'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}