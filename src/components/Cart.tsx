import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ShoppingCart, Plus, Minus, Trash2, X } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { Currency } from '@/lib/currency';
import { toast } from 'sonner';

interface CartProps {
  currency: Currency;
  language: string;
}

interface CheckoutFormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

export default function Cart({ currency, language }: CartProps) {
  const { 
    items, 
    isOpen, 
    toggleCart, 
    setCartOpen, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getTotalItems, 
    getTotalPrice 
  } = useCartStore();

  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState<CheckoutFormData>({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: ''
  });

  const formatPrice = (price: number) => {
    const rates = { USD: 1, IDR: 16800, EGP: 49.5 };
    const convertedPrice = price * rates[currency];
    
    switch (currency) {
      case 'USD':
        return `$${convertedPrice.toFixed(2)}`;
      case 'IDR':
        return `Rp ${convertedPrice.toLocaleString('id-ID')}`;
      case 'EGP':
        return `${convertedPrice.toFixed(2)} ج.م`;
      default:
        return `$${price.toFixed(2)}`;
    }
  };

  const handleQuantityChange = (bookId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(bookId);
    } else {
      updateQuantity(bookId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error(language === 'ar' ? 'السلة فارغة' : 'Cart is empty');
      return;
    }
    setShowCheckout(true);
  };

  const handleSubmitOrder = () => {
    if (!checkoutForm.name || !checkoutForm.phone) {
      toast.error(language === 'ar' ? 'يرجى ملء الحقول المطلوبة' : 'Please fill required fields');
      return;
    }

    // Create WhatsApp message
    const orderDetails = items.map(item => 
      `${item.book.titleAr} - ${language === 'ar' ? 'الكمية' : 'Qty'}: ${item.quantity}`
    ).join('\n');

    const totalPrice = formatPrice(getTotalPrice(currency));
    
    const message = `
${language === 'ar' ? 'طلب جديد من موقع دار الإمام القرافي' : 'New Order from Dar Al-Imam Al-Qarafi'}

${language === 'ar' ? 'بيانات العميل:' : 'Customer Details:'}
${language === 'ar' ? 'الاسم:' : 'Name:'} ${checkoutForm.name}
${language === 'ar' ? 'الهاتف:' : 'Phone:'} ${checkoutForm.phone}
${language === 'ar' ? 'البريد الإلكتروني:' : 'Email:'} ${checkoutForm.email}
${language === 'ar' ? 'العنوان:' : 'Address:'} ${checkoutForm.address}

${language === 'ar' ? 'تفاصيل الطلب:' : 'Order Details:'}
${orderDetails}

${language === 'ar' ? 'المجموع:' : 'Total:'} ${totalPrice}

${checkoutForm.notes ? `${language === 'ar' ? 'ملاحظات:' : 'Notes:'} ${checkoutForm.notes}` : ''}
    `.trim();

    const whatsappUrl = `https://wa.me/201014006053?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Clear cart and close dialogs
    clearCart();
    setShowCheckout(false);
    setCartOpen(false);
    
    toast.success(language === 'ar' ? 'تم إرسال الطلب بنجاح' : 'Order sent successfully');
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setCartOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm" className="relative">
            <ShoppingCart className="h-4 w-4" />
            {getTotalItems() > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                {getTotalItems()}
              </Badge>
            )}
          </Button>
        </SheetTrigger>
        
        <SheetContent className="w-full sm:max-w-lg" side="right">
          <SheetHeader>
            <SheetTitle className="text-right">
              {language === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
              {getTotalItems() > 0 && (
                <Badge variant="secondary" className="mr-2">
                  {getTotalItems()} {language === 'ar' ? 'عنصر' : 'items'}
                </Badge>
              )}
            </SheetTitle>
          </SheetHeader>

          <div className="flex flex-col h-full mt-6">
            {items.length === 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    {language === 'ar' ? 'السلة فارغة' : 'Your cart is empty'}
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                <div className="flex-1 overflow-auto space-y-4">
                  {items.map((item) => {
                    const finalPrice = item.book.isFlashSale && item.book.discount
                      ? item.book.priceUSD * (1 - item.book.discount / 100)
                      : item.book.priceUSD;

                    return (
                      <div key={item.book.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <img
                          src={item.book.image}
                          alt={item.book.title}
                          className="w-16 h-20 object-cover rounded"
                          onError={(e) => {
                            e.currentTarget.src = '/images/defaultbookcover.jpg';
                          }}
                        />
                        
                        <div className="flex-1 text-right">
                          <h3 className="font-medium text-sm">
                            {language === 'ar' ? item.book.titleAr : item.book.title}
                          </h3>
                          <p className="text-xs text-gray-500">
                            {language === 'ar' ? item.book.authorAr : item.book.author}
                          </p>
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => handleQuantityChange(item.book.id, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              
                              <span className="w-8 text-center text-sm">{item.quantity}</span>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => handleQuantityChange(item.book.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700 p-1"
                              onClick={() => removeItem(item.book.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="mt-2 text-right">
                            <span className="font-medium text-green-600">
                              {formatPrice(finalPrice * item.quantity)}
                            </span>
                            {item.book.isFlashSale && item.book.discount && (
                              <span className="text-xs text-gray-500 line-through mr-2">
                                {formatPrice(item.book.priceUSD * item.quantity)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Cart Footer */}
                <div className="border-t pt-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">
                      {language === 'ar' ? 'المجموع:' : 'Total:'}
                    </span>
                    <span className="text-lg font-bold text-green-600">
                      {formatPrice(getTotalPrice(currency))}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <Button 
                      onClick={handleCheckout}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      {language === 'ar' ? 'إتمام الطلب' : 'Checkout'}
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      onClick={clearCart}
                      className="w-full"
                    >
                      {language === 'ar' ? 'إفراغ السلة' : 'Clear Cart'}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Checkout Dialog */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-right">
              {language === 'ar' ? 'إتمام الطلب' : 'Complete Order'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                {language === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
              </Label>
              <Input
                id="name"
                value={checkoutForm.name}
                onChange={(e) => setCheckoutForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                className="text-right"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                {language === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
              </Label>
              <Input
                id="phone"
                value={checkoutForm.phone}
                onChange={(e) => setCheckoutForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder={language === 'ar' ? 'رقم الهاتف مع رمز البلد' : 'Phone with country code'}
                className="text-right"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </Label>
              <Input
                id="email"
                type="email"
                value={checkoutForm.email}
                onChange={(e) => setCheckoutForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder={language === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (optional)'}
                className="text-right"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">
                {language === 'ar' ? 'العنوان' : 'Address'}
              </Label>
              <Textarea
                id="address"
                value={checkoutForm.address}
                onChange={(e) => setCheckoutForm(prev => ({ ...prev, address: e.target.value }))}
                placeholder={language === 'ar' ? 'عنوان التوصيل (اختياري)' : 'Delivery address (optional)'}
                className="text-right"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">
                {language === 'ar' ? 'ملاحظات' : 'Notes'}
              </Label>
              <Textarea
                id="notes"
                value={checkoutForm.notes}
                onChange={(e) => setCheckoutForm(prev => ({ ...prev, notes: e.target.value }))}
                placeholder={language === 'ar' ? 'أي ملاحظات إضافية (اختياري)' : 'Any additional notes (optional)'}
                className="text-right"
                rows={2}
              />
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium">
                  {language === 'ar' ? 'المجموع:' : 'Total:'}
                </span>
                <span className="font-bold text-green-600">
                  {formatPrice(getTotalPrice(currency))}
                </span>
              </div>

              <div className="space-y-2">
                <Button 
                  onClick={handleSubmitOrder}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {language === 'ar' ? 'إرسال الطلب عبر واتساب' : 'Send Order via WhatsApp'}
                </Button>
                
                <Button 
                  variant="outline" 
                  onClick={() => setShowCheckout(false)}
                  className="w-full"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}