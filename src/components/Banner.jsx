import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"

function Banner() {
  return (
    <div className="w-full h-[320px] rounded-xl overflow-hidden">

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        loop
      >

        <SwiperSlide>
          <img
            src="http://localhost:5000/images/banner1.jpg"
            className="w-full h-[320px] object-cover"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="http://localhost:5000/images/banner2.jpg"
            className="w-full h-[320px] object-cover"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="http://localhost:5000/images/banner3.jpg"
            className="w-full h-[320px] object-cover"
          />
        </SwiperSlide>

      </Swiper>

    </div>
  )
}

export default Banner