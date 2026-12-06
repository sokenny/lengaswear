import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion'
import { useOnScreen, useIsMobile, useCursorParallax, getMotionProps, motionTransition, accent, plain } from '@/utils/index';
import { ANIMATE_BREAKPOINT } from '@/utils/constants';
import Link from 'next/link'
import Image from 'next/image'
import ArrowCta from '@/components/elements/ArrowCta/ArrowCta';
import styles from './FeaturedCategories.module.scss';

const FeaturedCategories:React.FC = () => {

    return (
        <section className={styles.FeaturedCategories}>
            <Link href="/relojes">
            <div className={styles.posterContainer}>
                <CategoryPoster title="Inspirados en la *Patagonia*" image="/categoria-relojes.webp" cta="VER RELOJES" href="/relojes" sizes="(max-width: 800px) 100vw, 60vw" />
            </div>
            </Link>
            <Link href="/billeteras">
            <div className={styles.posterContainer}>
                <CategoryPoster title="Descubrí lo *nuevo*" image="/categoria-billeteras.webp" cta="VER BILLETERAS" href="/billeteras" sizes="(max-width: 800px) 100vw, 40vw" />
            </div>
            </Link>
        </section>
    )
}

type CategoryPosterProps = {
    image: string,
    title: string,
    cta: string,
    href: string,
    // how wide the poster is on screen, so the browser downloads a photo of that size
    sizes: string
}

const CategoryPoster:React.FC<CategoryPosterProps> = ({image, title, cta, href, sizes}) => {
    
    const isMobile = useIsMobile();
    const textRef = useRef<HTMLDivElement>(null);
    const isIntersecting = useOnScreen(textRef, ANIMATE_BREAKPOINT * (isMobile ? .6 : .3));
    const parallax = useCursorParallax();
    const [hovering, setHovering] = useState(false)
    const initialAnimationFinished = useRef(false);
    const hasIntersected = useRef(false)
    if(isIntersecting && !hasIntersected.current) hasIntersected.current = true;

    useEffect(()=>{
        if(isIntersecting){
            const timeoutId = setTimeout(() => {
                initialAnimationFinished.current = true
            }, 1000);
            return () => clearTimeout(timeoutId);
        }
    }, [isIntersecting])

    return (
        <div 
        className={styles.CategoryPoster} 
        onMouseMove={(e)=>initialAnimationFinished.current && parallax.onMouseMove(e)}
        onMouseEnter={()=>initialAnimationFinished.current && setHovering(true)}
        onMouseLeave={()=>initialAnimationFinished.current && setHovering(false)}
        >
            <div className={styles.labelArea} ref={textRef}>
                <motion.div
                className={styles.label}
                {...getMotionProps("slideVertical", hasIntersected.current, {delay: .15})}
                >
                    <h3>{accent(title)}</h3>
                    <ArrowCta cta={cta} />
                </motion.div>
            </div>
            <motion.div 
            className={styles.CategoryPoster__image}
            initial={{scale: 1.25}}
            animate={isIntersecting && {scale: hovering ? 1.14 : 1.1}}
            transition={motionTransition("slow")}
            style={{x: parallax.x, y: parallax.y}}
            >
                <div>
                    <Image src={image} fill sizes={sizes} style={{ objectFit: "cover" }} alt={plain(title)} />
                </div>
            </motion.div>

        </div>
    )
}

export default FeaturedCategories;
