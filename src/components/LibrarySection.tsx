import { genres } from '@/lib/data';

interface LibrarySectionProps {
  language: string;
  onGenreClick: (genreId: string) => void;
}

export default function LibrarySection({ language, onGenreClick }: LibrarySectionProps) {
  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {language === 'ar' ? 'أقسام المكتبة' : 'Library Sections'}
          </h2>
          <p className="text-gray-600">
            {language === 'ar' ? 'تصفح الكتب حسب التخصص' : 'Browse books by specialization'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {genres.map((genre) => (
            <div
              key={genre.id}
              className="group cursor-pointer"
              onClick={() => onGenreClick(genre.id)}
            >
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                {/* Placeholder for genre image */}
                <div className="aspect-square bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg mb-3 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-2xl mb-1">📚</div>
                    <div className="text-xs font-semibold">
                      {(language === 'ar' ? genre.nameAr : genre.name).split(' ')[0]}
                    </div>
                  </div>
                </div>
                
                <h3 className="text-sm font-semibold text-gray-800 text-center leading-tight">
                  {language === 'ar' ? genre.nameAr : genre.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}