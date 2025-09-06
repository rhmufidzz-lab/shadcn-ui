// Mock data for the Islamic book catalog

export interface Book {
  id: string;
  title: string;
  titleAr: string;
  author: string;
  authorAr: string;
  muhaqqiq?: string;
  muhaqqiqAr?: string;
  publisher: string;
  publisherAr: string;
  genre: string;
  genreAr: string;
  year: number;
  edition: number;
  volumes: number;
  pages: number;
  coverType: string;
  paperType: string;
  paperColor: string;
  size: string;
  weight: number;
  priceUSD: number;
  isFlashSale: boolean;
  discount?: number;
  image: string;
  description: string;
  descriptionAr: string;
}

export interface Publisher {
  id: string;
  name: string;
  nameAr: string;
  logo: string;
  discount: number;
}

export interface Genre {
  id: string;
  name: string;
  nameAr: string;
  image: string;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  titleAr: string;
  link?: string;
}

export const publishers: Publisher[] = [
  { id: '1', name: 'Dar Al-Hadith', nameAr: 'دار الحديث', logo: '/assets/publishers/dar-hadith.png', discount: 35 },
  { id: '2', name: 'Dar Al-Fath', nameAr: 'دار الفتح', logo: '/assets/publishers/dar-fath.png', discount: 30 },
  { id: '3', name: 'Dar Al-Taqwa', nameAr: 'دار التقوى', logo: '/assets/publishers/dar-taqwa.png', discount: 40 },
  { id: '4', name: 'Dar Diya Al-Sham', nameAr: 'دار ضياء الشام', logo: '/assets/publishers/dar-diya.png', discount: 25 },
  { id: '5', name: 'Dar Al-Taqwa Egypt', nameAr: 'دار التقوى مصر', logo: '/assets/publishers/dar-taqwa-egypt.png', discount: 35 },
  { id: '6', name: 'Usul Al-Din', nameAr: 'أصول الدين', logo: '/assets/publishers/usul-din.png', discount: 30 },
  { id: '7', name: 'Dar Al-Zahiriya', nameAr: 'دار الظاهرية', logo: '/assets/publishers/dar-zahiriya.png', discount: 20 },
  { id: '8', name: 'Arwaqa', nameAr: 'أروقة', logo: '/assets/publishers/arwaqa.png', discount: 15 },
  { id: '9', name: 'Mufakkirun', nameAr: 'مفكرون', logo: '/assets/publishers/mufakkirun.png', discount: 25 },
  { id: '10', name: 'Dar Al-Lubab', nameAr: 'دار اللباب', logo: '/assets/publishers/dar-lubab.png', discount: 30 }
];

export const genres: Genre[] = [
  { id: '1', name: 'Hadith and Sciences', nameAr: 'الحديث الشريف وعلومه', image: '/assets/genres/hadith.jpg' },
  { id: '2', name: 'Quran and Sciences', nameAr: 'القرآن الكريم وعلومه', image: '/assets/genres/quran.jpg' },
  { id: '3', name: 'Sufism and Conduct', nameAr: 'السلوك والتصوف', image: '/assets/genres/sufism.jpg' },
  { id: '4', name: 'Islamic Creed', nameAr: 'العقيدة الإسلامية', image: '/assets/genres/creed.jpg' },
  { id: '5', name: 'Fiqh and Principles', nameAr: 'الفقه وأصوله', image: '/assets/genres/fiqh.jpg' },
  { id: '6', name: 'Arabic Language', nameAr: 'اللغة العربية وعلومها', image: '/assets/genres/language.jpg' },
  { id: '7', name: 'Logic and Theology', nameAr: 'المنطق وعلم الكلام', image: '/assets/genres/logic.jpg' },
  { id: '8', name: 'History and Biography', nameAr: 'التاريخ والتراجم', image: '/assets/genres/history.jpg' },
  { id: '9', name: 'Islamic Studies', nameAr: 'دراسات إسلامية', image: '/assets/genres/studies.jpg' },
  { id: '10', name: 'Seerah and Characteristics', nameAr: 'السيرة والشمائل', image: '/assets/genres/seerah.jpg' },
  { id: '11', name: 'Complete Works', nameAr: 'الأعمال الكاملة', image: '/assets/genres/complete.jpg' },
  { id: '12', name: 'Other Books', nameAr: 'كتب أخرى', image: '/assets/genres/others.jpg' }
];

export const banners: Banner[] = [
  { id: '1', image: '/assets/banners/banner1.jpg', title: 'Islamic Heritage Collection', titleAr: 'مجموعة التراث الإسلامي' },
  { id: '2', image: '/assets/banners/banner2.jpg', title: 'New Arrivals', titleAr: 'الوصولات الجديدة' },
  { id: '3', image: '/assets/banners/banner3.jpg', title: 'Special Offers', titleAr: 'عروض خاصة' }
];

export const books: Book[] = [
  {
    id: '1',
    title: 'Sharh Usul I\'tiqad Ahl Al-Sunnah',
    titleAr: 'شرح أصول اعتقاد أهل السنة',
    author: 'Al-Lalikai',
    authorAr: 'اللالكائي',
    muhaqqiq: 'Ahmad Sa\'d Hamdan',
    muhaqqiqAr: 'أحمد سعد حمدان',
    publisher: 'Dar Al-Hadith',
    publisherAr: 'دار الحديث',
    genre: 'Islamic Creed',
    genreAr: 'العقيدة الإسلامية',
    year: 2023,
    edition: 1,
    volumes: 3,
    pages: 1200,
    coverType: 'Hard Cover',
    paperType: 'Cream Paper',
    paperColor: 'Cream',
    size: '17x24 cm',
    weight: 2.5,
    priceUSD: 45.00,
    isFlashSale: true,
    discount: 20,
    image: '/assets/books/book1.jpg',
    description: 'A comprehensive explanation of the fundamentals of Sunni Islamic creed.',
    descriptionAr: 'شرح شامل لأصول العقيدة الإسلامية عند أهل السنة والجماعة'
  },
  {
    id: '2',
    title: 'Sharh Fath Al-Qadeer fi Elm Al-Usul',
    titleAr: 'شرح فتح القدير في علم الأصول',
    author: 'Ibn Al-Humam',
    authorAr: 'ابن الهمام',
    publisher: 'Dar Al-Fath',
    publisherAr: 'دار الفتح',
    genre: 'Fiqh and Principles',
    genreAr: 'الفقه وأصوله',
    year: 2022,
    edition: 2,
    volumes: 4,
    pages: 1800,
    coverType: 'Hard Cover',
    paperType: 'White Paper',
    paperColor: 'White',
    size: '17x24 cm',
    weight: 3.2,
    priceUSD: 65.00,
    isFlashSale: true,
    discount: 15,
    image: '/assets/books/book2.jpg',
    description: 'A detailed commentary on the principles of Islamic jurisprudence.',
    descriptionAr: 'شرح مفصل لأصول الفقه الإسلامي'
  },
  {
    id: '3',
    title: 'Al-Fiqh Ala Al-Madhahib Al-Arba\'a',
    titleAr: 'الفقه على المذاهب الأربعة',
    author: 'Abd Al-Rahman Al-Jaziri',
    authorAr: 'عبد الرحمن الجزيري',
    publisher: 'Dar Al-Taqwa',
    publisherAr: 'دار التقوى',
    genre: 'Fiqh and Principles',
    genreAr: 'الفقه وأصوله',
    year: 2023,
    edition: 3,
    volumes: 5,
    pages: 2200,
    coverType: 'Hard Cover',
    paperType: 'Cream Paper',
    paperColor: 'Cream',
    size: '17x24 cm',
    weight: 4.1,
    priceUSD: 85.00,
    isFlashSale: false,
    image: '/assets/books/book3.jpg',
    description: 'Comprehensive fiqh according to the four major Islamic schools of thought.',
    descriptionAr: 'الفقه الشامل على المذاهب الأربعة المعتبرة'
  }
];

export const currencyRates = {
  USD: 1,
  IDR: 16800,
  EGP: 49.5
};

export const languages = {
  en: 'English',
  ar: 'العربية',
  id: 'Indonesia'
};