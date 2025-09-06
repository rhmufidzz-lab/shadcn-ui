import { Book } from '@/lib/data';
import { Currency, formatCurrency } from '@/lib/currency';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

interface BookCardProps {
  book: Book;
  currency: Currency;
  language: string;
  onClick: (bookId: string) => void;
}

export default function BookCard({ book, currency, language, onClick }: BookCardProps) {
  const discountedPrice = book.discount 
    ? book.priceUSD * (1 - book.discount / 100)
    : book.priceUSD;

  return (
    <Card 
      className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
      onClick={() => onClick(book.id)}
    >
      <CardContent className="p-4">
        {/* Book Cover */}
        <div className="relative mb-3">
          <div className="aspect-[3/4] bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center overflow-hidden">
            {/* Placeholder for book cover */}
            <div className="text-center p-4">
              <div className="text-amber-700 text-4xl mb-2">📖</div>
              <div className="text-xs text-amber-800 font-semibold leading-tight">
                {(language === 'ar' ? book.titleAr : book.title).substring(0, 20)}...
              </div>
            </div>
          </div>
          
          {/* Flash Sale Badge */}
          {book.isFlashSale && (
            <Badge className="absolute top-2 left-2 bg-red-500 text-white">
              {language === 'ar' ? 'عرض خاص' : 'Flash Sale'}
            </Badge>
          )}

          {/* New Badge */}
          {book.year >= 2023 && (
            <Badge className="absolute top-2 right-2 bg-green-500 text-white">
              {language === 'ar' ? 'جديد' : 'New'}
            </Badge>
          )}
        </div>

        {/* Book Info */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm leading-tight line-clamp-2 text-gray-800">
            {language === 'ar' ? book.titleAr : book.title}
          </h3>
          
          <p className="text-xs text-gray-600">
            {language === 'ar' ? book.authorAr : book.author}
          </p>
          
          <p className="text-xs text-blue-600">
            {language === 'ar' ? book.publisherAr : book.publisher}
          </p>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              {book.discount ? (
                <div className="space-y-1">
                  <div className="text-sm font-bold text-green-600">
                    {formatCurrency(discountedPrice, currency)}
                  </div>
                  <div className="text-xs text-gray-500 line-through">
                    {formatCurrency(book.priceUSD, currency)}
                  </div>
                </div>
              ) : (
                <div className="text-sm font-bold text-gray-800">
                  {formatCurrency(book.priceUSD, currency)}
                </div>
              )}
            </div>
            
            {book.discount && (
              <Badge variant="destructive" className="text-xs">
                -{book.discount}%
              </Badge>
            )}
          </div>

          {/* Additional Info */}
          <div className="text-xs text-gray-500 space-y-1">
            <div>{book.volumes} {language === 'ar' ? 'مجلد' : 'volumes'}</div>
            <div>{book.pages} {language === 'ar' ? 'صفحة' : 'pages'}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}