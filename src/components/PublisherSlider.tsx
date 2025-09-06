import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { publishers } from '@/lib/data';

interface PublisherSliderProps {
  language: string;
  onPublisherClick: (publisherId: string) => void;
}

export default function PublisherSlider({ language, onPublisherClick }: PublisherSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = window.innerWidth < 768 ? 3 : 6;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => 
        prev + itemsPerView >= publishers.length ? 0 : prev + itemsPerView
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [itemsPerView]);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= publishers.length ? 0 : prev + itemsPerView
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev - itemsPerView < 0 ? Math.max(0, publishers.length - itemsPerView) : prev - itemsPerView
    );
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {language === 'ar' ? 'دور النشر' : 'Publishers'}
          </h2>
          <p className="text-gray-600">
            {language === 'ar' ? 'اختر من دور النشر المتميزة' : 'Choose from distinguished publishers'}
          </p>
        </div>

        <div className="relative">
          {/* Publisher Grid */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
            >
              {publishers.map((publisher) => (
                <div
                  key={publisher.id}
                  className={`flex-shrink-0 px-2 ${window.innerWidth < 768 ? 'w-1/3' : 'w-1/6'}`}
                  style={{ minWidth: `${100 / itemsPerView}%` }}
                >
                  <div 
                    className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
                    onClick={() => onPublisherClick(publisher.id)}
                  >
                    <div className="aspect-square bg-gray-200 rounded-full flex items-center justify-center group-hover:bg-blue-50 transition-colors mb-3">
                      {/* Placeholder for publisher logo */}
                      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-xl">
                          {(language === 'ar' ? publisher.nameAr : publisher.name).charAt(0)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <h3 className="font-semibold text-sm text-gray-800 leading-tight mb-2 min-h-[2.5rem] flex items-center justify-center">
                        <span className="text-center">
                          {language === 'ar' ? publisher.nameAr : publisher.name}
                        </span>
                      </h3>
                      {publisher.discount > 0 && (
                        <span className="inline-block bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          -{publisher.discount}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white shadow-lg hover:bg-gray-50"
            onClick={prevSlide}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white shadow-lg hover:bg-gray-50"
            onClick={nextSlide}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}