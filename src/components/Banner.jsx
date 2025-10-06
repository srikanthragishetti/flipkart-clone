import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    { id: 1, title: 'Super Sale!', subtitle: 'Up to 80% Off',color: 'from-red-600 to-red-600'  ,img:"https://res.cloudinary.com/damvpzjpo/image/upload/v1759732366/1.1_k6odex.webp"},
    { id: 2, title: 'New Arrivals', subtitle: 'Latest Mobiles', color: 'from-blue-600 to-blue-600',img:"https://res.cloudinary.com/damvpzjpo/image/upload/v1759732512/2_xbpeyq.webp" },
    { id: 3, title: 'Flight Bookings', subtitle: 'Travels upto 20% off', color: 'from-red-600 to-red-600',img:"https://res.cloudinary.com/damvpzjpo/image/upload/v1759732443/1_gije9p.webp" },
    { id: 4, title: 'Kitchen Items', subtitle: 'All items 30% off', color: 'from-red-600 to-red-600',img:"https://res.cloudinary.com/damvpzjpo/image/upload/v1759732636/3_yrzmde.webp" },
    { id: 4, title: 'Electronic Gadgets', subtitle: 'Best Deals on speakers', color: 'from-purple-600 to-purple-600',img:"https://res.cloudinary.com/damvpzjpo/image/upload/v1759732724/4_oja42l.webp" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="relative h-64 md:h-96 overflow-hidden rounded-xl shadow-2xl mb-8">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
            index === currentSlide 
              ? 'translate-x-0' 
              : index < currentSlide 
              ? '-translate-x-full' 
              : 'translate-x-full'
          }`}
        >
          <div className={`w-full h-full bg-gradient-to-r ${banner.color} flex items-center justify-center text-white`}>
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-bounce">{banner.title}</h2>
              <p className="text-xl md:text-2xl">{banner.subtitle}</p>
              {banner.img && <img src={banner.img} alt={banner.title} className="" />}
            </div>
          </div>
        </div>
      ))}
      
      <button 
        onClick={() => setCurrentSlide((currentSlide - 1 + banners.length) % banners.length)} 
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 transition-all"
      >
        <ChevronLeft size={35} className="text-white" />
      </button>
      
      <button 
        onClick={() => setCurrentSlide((currentSlide + 1) % banners.length)} 
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 transition-all"
      >
        <ChevronRight size={35} className="text-white" />
      </button>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button 
            key={index} 
            onClick={() => setCurrentSlide(index)} 
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
            }`} 
          />
        ))}
      </div>
    </div>
  );
}