
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Header({ cartCount, onCheckout }) {
  return (
    <header className="bg-white shadow">
      <div className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold text-blue-700">MyShop</h1>
        <button
          onClick={onCheckout}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Checkout ({cartCount})
        </button>
      </div>

      <div className="w-full h-64 relative z-0">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="w-full h-full"
        >
          <SwiperSlide>
            <img src="/hero/hero1.jpg" alt="Hero 1" className="w-full h-64 object-cover" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="/hero/hero2.jpg" alt="Hero 2" className="w-full h-64 object-cover" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="/hero/hero3.jpg" alt="Hero 3" className="w-full h-64 object-cover" />
          </SwiperSlide>
        </Swiper>
      </div>
    </header>
  );
}
