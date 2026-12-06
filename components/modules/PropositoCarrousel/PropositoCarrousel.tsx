import { useRef, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useOnScreen } from "@/utils/index";
import { ANIMATE_BREAKPOINT } from "@/utils/constants";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination"

const PropositoCarrousel:React.FC = () => {

    const carrouselRef = useRef<HTMLDivElement>(null)
    const slides = ["proposito-1", "proposito-2", "proposito-3", "proposito-4"]
    const swiperRef = useRef<SwiperClass | null>(null)
    const carrouselIntersecting = useOnScreen(carrouselRef, ANIMATE_BREAKPOINT) 

    const reduceMotion = useReducedMotion();

    useEffect(()=>{
        if(carrouselIntersecting && !reduceMotion) {
            swiperRef.current?.autoplay?.start()
        }else{
            swiperRef.current?.autoplay?.stop()
        }
    }, [carrouselIntersecting, reduceMotion])
    
    return (
        <div ref={carrouselRef}>
        <Swiper 
        onSwiper={(swiper) => { swiperRef.current = swiper }}
        modules={[Pagination, Autoplay]}
        pagination={true}
        slidesPerView={1.2}
        spaceBetween={15}
        autoplay={{delay: 3000}}
        className="CarrouselSection">
            {slides.map((slide, i)=>
                <SwiperSlide key={i}>
                    <Image src={`/billeteras/${slide}.webp`} height={700} width={522} sizes="(max-width: 800px) 80vw, 522px" alt={slide}  />
                </SwiperSlide>
            )}
        </Swiper>
        </div>
    )
}

export default PropositoCarrousel;