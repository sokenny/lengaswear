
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
import styles from './ColoresCarrousel.module.scss';

const ColoresCarrousel:React.FC<{billetera:string, showPagination?:false}> = ({billetera, showPagination=false}) => {
    
    const carrouselRef =  useRef<any>(null)
    const swiperRef = useRef<SwiperClass | null>(null)
    const slides = ["frente","abierto","costado","detalle"].map((foto)=> `/billeteras/${billetera}/${foto}.webp`)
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
        <div className={`${styles.ColoresCarrousel}`} ref={carrouselRef}>
            <Swiper 
            onSwiper={(swiper) => { swiperRef.current = swiper }}
            modules={[Pagination, Autoplay]}
            pagination={showPagination}
            slidesPerView={1.2}
            spaceBetween={5}
            centeredSlides={true}
            autoplay={{delay: 1500}}
            className="noPagination ColoresCarrousel">
                {slides.map((slide, i)=>
                    <SwiperSlide key={i}>
                        <Image src={slide} height={600} width={522} alt={billetera} />
                    </SwiperSlide>
                )}
            </Swiper>
        </div>
    )
}

export default ColoresCarrousel;