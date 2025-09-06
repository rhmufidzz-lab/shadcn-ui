import { useState } from 'react';
import { ArrowLeft, Share2, Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Book, books } from '@/lib/data';
import { Currency, formatCurrency } from '@/lib/currency';
import Header from '@/components/Header';
import BookCard from '@/components/BookCard';

interface BookDetailProps {
  book: Book;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  language: string;
  setLanguage: (language: string) => void;
  onBack: () => void;
  onBookClick: (bookId: string) => void;
}

export default function BookDetail({ 
  book, 
  currency, 
  setCurrency, 
  language, 
  setLanguage, 
  onBack, 
  onBookClick 
}: BookDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const discountedPrice = book.discount 
    ? book.priceUSD * (1 - book.discount / 100)
    : book.priceUSD;

  const handleWhatsAppOrder = (isIndonesia: boolean = false) => {
    const phoneNumber = isIndonesia ? '6285163682122' : '201014006053';
    const adminLocation = isIndonesia ? 'Indonesia' : 'Egypt';
    
    const message = `
${language === 'ar' ? 'السلام عليكم، أريد طلب الكتاب التالي:' : 'Hello, I would like to order the following book:'}

${language === 'ar' ? 'عنوان الكتاب:' : 'Book Title:'} ${language === 'ar' ? book.titleAr : book.title}
${language === 'ar' ? 'المؤلف:' : 'Author:'} ${language === 'ar' ? book.authorAr : book.author}
${language === 'ar' ? 'الناشر:' : 'Publisher:'} ${language === 'ar' ? book.publisherAr : book.publisher}
${language === 'ar' ? 'السعر:' : 'Price:'} ${formatCurrency(discountedPrice, currency)}
${language === 'ar' ? 'الكمية:' : 'Quantity:'} ${quantity}

${language === 'ar' ? 'بيانات المشتري:' : 'Buyer Information:'}
${language === 'ar' ? 'الاسم:' : 'Name:'} ${buyerName}
${language === 'ar' ? 'العنوان:' : 'Address:'} ${buyerAddress}

${language === 'ar' ? `الشحن إلى: ${adminLocation}` : `Shipping to: ${adminLocation}`}
    `.trim();

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Related books (same genre)
  const relatedBooks = books.filter(b => 
    b.id !== book.id && 
    (b.genre === book.genre || b.genreAr === book.genreAr)
  ).slice(0, 6);

  // Dummy handlers for header
  const handlePublisherSelect = () => {};
  const handleGenreSelect = () => {};
  const handleSearch = () => {};

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Keep Header */}
      <Header
        currency={currency}
        setCurrency={setCurrency}
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onBookSelect={onBookClick}
        onPublisherSelect={handlePublisherSelect}
        onGenreSelect={handleGenreSelect}
        onSearch={handleSearch}
      />

      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {language === 'ar' ? 'العودة' : 'Back'}
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Book Image */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-amber-700 text-6xl mb-4">📖</div>
                <div className="text-amber-800 font-semibold text-lg">
                  {language === 'ar' ? book.titleAr : book.title}
                </div>
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {language === 'ar' ? book.titleAr : book.title}
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                {language === 'ar' ? book.authorAr : book.author}
              </p>
              
              <div className="flex items-center space-x-4 mb-4">
                {book.isFlashSale && (
                  <Badge className="bg-red-500 text-white">
                    {language === 'ar' ? 'عرض خاص' : 'Flash Sale'}
                  </Badge>
                )}
                {book.year >= 2023 && (
                  <Badge className="bg-green-500 text-white">
                    {language === 'ar' ? 'جديد' : 'New'}
                  </Badge>
                )}
              </div>
            </div>

            {/* Price */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">
                      {language === 'ar' ? 'السعر:' : 'Price:'}
                    </span>
                    <div className="text-right">
                      {book.discount ? (
                        <div>
                          <div className="text-2xl font-bold text-green-600">
                            {formatCurrency(discountedPrice, currency)}
                          </div>
                          <div className="text-sm text-gray-500 line-through">
                            {formatCurrency(book.priceUSD, currency)}
                          </div>
                          <Badge variant="destructive" className="ml-2">
                            -{book.discount}%
                          </Badge>
                        </div>
                      ) : (
                        <div className="text-2xl font-bold text-gray-900">
                          {formatCurrency(book.priceUSD, currency)}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Multi-currency display */}
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span>Egyptian Pound (EGP):</span>
                      <span className="font-semibold">{formatCurrency(discountedPrice, 'EGP')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dollar (USD):</span>
                      <span className="font-semibold">{formatCurrency(discountedPrice, 'USD')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Indonesian Rupiah (IDR):</span>
                      <span className="font-semibold">{formatCurrency(discountedPrice, 'IDR')}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Book Information */}
            <Card>
              <CardHeader>
                <CardTitle>
                  {language === 'ar' ? 'معلومات الكتاب' : 'Book Information'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'المؤلف:' : 'Author:'}</span>
                    <p>{language === 'ar' ? book.authorAr : book.author}</p>
                  </div>
                  {book.muhaqqiq && (
                    <div>
                      <span className="font-semibold">{language === 'ar' ? 'المحقق:' : 'Editor:'}</span>
                      <p>{language === 'ar' ? book.muhaqqiqAr : book.muhaqqiq}</p>
                    </div>
                  )}
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'الناشر:' : 'Publisher:'}</span>
                    <p>{language === 'ar' ? book.publisherAr : book.publisher}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'التصنيف:' : 'Genre:'}</span>
                    <p>{language === 'ar' ? book.genreAr : book.genre}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'سنة النشر:' : 'Year:'}</span>
                    <p>{book.year}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'الطبعة:' : 'Edition:'}</span>
                    <p>{book.edition}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'عدد المجلدات:' : 'Volumes:'}</span>
                    <p>{book.volumes}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'عدد الصفحات:' : 'Pages:'}</span>
                    <p>{book.pages}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'نوع الغلاف:' : 'Cover Type:'}</span>
                    <p>{book.coverType}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'نوع الورق:' : 'Paper Type:'}</span>
                    <p>{book.paperType}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'الحجم:' : 'Size:'}</span>
                    <p>{book.size}</p>
                  </div>
                  <div>
                    <span className="font-semibold">{language === 'ar' ? 'الوزن:' : 'Weight:'}</span>
                    <p>{book.weight} kg</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Form */}
            <Card>
              <CardHeader>
                <CardTitle>
                  {language === 'ar' ? 'نموذج الطلب' : 'Order Form'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === 'ar' ? 'اسم المشتري' : 'Buyer Name'}
                  </label>
                  <Input
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === 'ar' ? 'العنوان' : 'Address'}
                  </label>
                  <Textarea
                    value={buyerAddress}
                    onChange={(e) => setBuyerAddress(e.target.value)}
                    placeholder={language === 'ar' ? 'أدخل عنوانك الكامل' : 'Enter your complete address'}
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === 'ar' ? 'الكمية' : 'Quantity'}
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  />
                </div>

                {/* WhatsApp Order Buttons */}
                <div className="space-y-3">
                  <Button 
                    onClick={() => handleWhatsAppOrder(false)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    disabled={!buyerName || !buyerAddress}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {language === 'ar' ? 'اطلب عبر واتساب مصر الآن' : 'Order Via WhatsApp Egypt Now'}
                  </Button>
                  
                  <Button 
                    onClick={() => handleWhatsAppOrder(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={!buyerName || !buyerAddress}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {language === 'ar' ? 'اطلب عبر واتساب للشحن إلى إندونيسيا (الإدارة الإندونيسية)' : 'Order Via WhatsApp for Indonesia Shipping (Indonesia Admin)'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Books Section */}
        {relatedBooks.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {language === 'ar' ? 'كتب ذات صلة' : 'Related Books'}
              </h2>
              <p className="text-gray-600">
                {language === 'ar' ? 'كتب أخرى في نفس التخصص' : 'Other books in the same category'}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {relatedBooks.map((relatedBook) => (
                <BookCard
                  key={relatedBook.id}
                  book={relatedBook}
                  currency={currency}
                  language={language}
                  onClick={onBookClick}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}