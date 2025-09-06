import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Building2, 
  Tags, 
  ShoppingCart, 
  TrendingUp, 
  Users,
  DollarSign,
  Package,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search
} from 'lucide-react';
import { useAdminStore } from '@/lib/admin-store';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function AdminPanel() {
  const {
    books,
    publishers,
    genres,
    orders,
    loading,
    fetchBooks,
    fetchPublishers,
    fetchGenres,
    fetchOrders,
  } = useAdminStore();

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Fetch all data on component mount
    fetchBooks();
    fetchPublishers();
    fetchGenres();
    fetchOrders();
  }, [fetchBooks, fetchPublishers, fetchGenres, fetchOrders]);

  // Calculate statistics
  const stats = {
    totalBooks: books.length,
    totalPublishers: publishers.length,
    totalGenres: genres.length,
    totalOrders: orders.length,
    flashSaleBooks: books.filter(book => book.isFlashSale).length,
    totalRevenue: orders.reduce((sum, order) => sum + (order.total_amount || 0), 0),
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.titleAr.includes(searchTerm) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.authorAr.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-2">مرحباً بك في لوحة التحكم</h1>
        <p className="text-blue-100">إدارة متجر دار الإمام القرافي للكتب الإسلامية</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">إجمالي الكتب</CardTitle>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{stats.totalBooks}</div>
            <p className="text-xs text-blue-600">
              {stats.flashSaleBooks} في العروض الخاصة
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-800">دور النشر</CardTitle>
            <Building2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{stats.totalPublishers}</div>
            <p className="text-xs text-green-600">ناشر نشط</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">الأقسام</CardTitle>
            <Tags className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{stats.totalGenres}</div>
            <p className="text-xs text-purple-600">قسم متاح</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">الطلبات</CardTitle>
            <ShoppingCart className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{stats.totalOrders}</div>
            <p className="text-xs text-orange-600">طلب إجمالي</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="books" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="books">إدارة الكتب</TabsTrigger>
          <TabsTrigger value="publishers">دور النشر</TabsTrigger>
          <TabsTrigger value="genres">الأقسام</TabsTrigger>
          <TabsTrigger value="orders">الطلبات</TabsTrigger>
        </TabsList>

        {/* Books Management */}
        <TabsContent value="books" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>إدارة الكتب</CardTitle>
                  <CardDescription>
                    إضافة وتعديل وحذف الكتب في المتجر
                  </CardDescription>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="ml-2 h-4 w-4" />
                  إضافة كتاب جديد
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Search */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="البحث في الكتب..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>

              {/* Books List */}
              <div className="space-y-3">
                {loading.books ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-gray-500 mt-2">جاري تحميل الكتب...</p>
                  </div>
                ) : filteredBooks.length === 0 ? (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">لا توجد كتب متاحة</p>
                  </div>
                ) : (
                  filteredBooks.slice(0, 10).map((book) => (
                    <div key={book.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <img
                          src={book.image}
                          alt={book.title}
                          className="w-12 h-16 object-cover rounded"
                          onError={(e) => {
                            e.currentTarget.src = '/images/DefaultBookCover.jpg';
                          }}
                        />
                        <div className="text-right">
                          <h3 className="font-medium text-gray-900">{book.titleAr}</h3>
                          <p className="text-sm text-gray-500">{book.authorAr}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {book.publisher}
                            </Badge>
                            {book.isFlashSale && (
                              <Badge variant="destructive" className="text-xs">
                                عرض خاص
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className="text-right mr-4">
                          <p className="font-medium text-green-600">
                            ${book.priceUSD}
                          </p>
                          <p className="text-xs text-gray-500">
                            {book.volumes} مجلد
                          </p>
                        </div>
                        
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Publishers Management */}
        <TabsContent value="publishers" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>إدارة دور النشر</CardTitle>
                  <CardDescription>
                    إضافة وتعديل دور النشر والخصومات
                  </CardDescription>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="ml-2 h-4 w-4" />
                  إضافة دار نشر
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {publishers.map((publisher) => (
                  <div key={publisher.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <img
                        src={publisher.logo}
                        alt={publisher.name}
                        className="w-12 h-12 object-contain rounded"
                        onError={(e) => {
                          e.currentTarget.src = '/assets/publishers/default.png';
                        }}
                      />
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{publisher.nameAr}</h3>
                    <p className="text-sm text-gray-500 mb-2">{publisher.name}</p>
                    <Badge variant="secondary">
                      خصم {publisher.discount}%
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Genres Management */}
        <TabsContent value="genres" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>إدارة الأقسام</CardTitle>
                  <CardDescription>
                    إضافة وتعديل أقسام الكتب
                  </CardDescription>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="ml-2 h-4 w-4" />
                  إضافة قسم جديد
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {genres.map((genre) => (
                  <div key={genre.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <img
                      src={genre.image}
                      alt={genre.name}
                      className="w-full h-32 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/genres/default.jpg';
                      }}
                    />
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{genre.nameAr}</h3>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">{genre.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Management */}
        <TabsContent value="orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>إدارة الطلبات</CardTitle>
              <CardDescription>
                متابعة وإدارة طلبات العملاء
              </CardDescription>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">لا توجد طلبات حتى الآن</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div key={order.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">
                            طلب #{order.id.slice(0, 8)}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {order.customer_name} - {order.customer_phone}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-green-600">
                            ${order.total_amount}
                          </p>
                          <Badge variant="outline">
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}