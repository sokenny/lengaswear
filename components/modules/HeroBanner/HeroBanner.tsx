import { motion, useReducedMotion } from "framer-motion";
import { getImageProps } from 'next/image';
import { accent } from '@/utils/index';
import { arrow } from '@/utils/icons';
import { brushUnderline } from '@/utils/icons/brush';
import styles from './HeroBanner.module.scss';

type HeroBannerProps = {
    title: string,
    subtitle: string,   
    image: string,
    imageMobile: string,
    cta: string,
    onClick: () => void,
}

// Same breakpoint as $mobile in styles/_variables.scss.
const MOBILE_QUERY = "(max-width: 800px)";
const IMAGE_ALT = "craftman working";

// The title, the button and the photo zoom enter with CSS (see the stylesheet), so they
// are on screen with the first paint instead of waiting for JavaScript.
const HeroBanner:React.FC<HeroBannerProps> = ({title, subtitle, cta, image, imageMobile, onClick}) => {

    // Both crops go in the markup and the browser picks one from the media query,
    // so the right photo starts loading with the HTML.
    const common = {
        alt: IMAGE_ALT,
        fill: true,
        sizes: "100vw",
        loading: "eager" as const,
        fetchPriority: "high" as const,
        style: {objectFit: "cover" as const},
    };
    const { props: { srcSet: desktopSrcSet } } = getImageProps({...common, src: image});
    const { props: { srcSet: mobileSrcSet, ...imgProps } } = getImageProps({...common, src: imageMobile});

    return (
        <section 
        className={styles.HeroBanner}
        >
            <div className={styles.text}>
                <h1 className={styles.title}>
                    <span className={styles.lead}>
                        {subtitle}
                    </span>
                    <span className={styles.word}>
                        <span className={styles.underlined}>
                            {accent(title)}
                            <BrushUnderline />
                        </span>
                    </span>
                </h1>
                <button 
                className={styles.cta}
                onClick={onClick}
                >
                    <span>{cta}</span>
                    {arrow(22, "current")}
                </button>
            </div>
            <div className={styles.background}>
                <div>
                    <div className={styles.overlay} />
                    <div className={styles.zoom}>
                        <div className={styles.base}>
                            <picture>
                                <source media={MOBILE_QUERY} srcSet={mobileSrcSet} sizes="100vw" />
                                <source srcSet={desktopSrcSet} sizes="100vw" />
                                <img {...imgProps} alt={IMAGE_ALT} />
                            </picture>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

// Gold brush pass under the title. It is painted from left to right once the title has settled.
const BrushUnderline:React.FC = () => {
    const reduceMotion = useReducedMotion();

    return (
        <svg className={styles.brush} viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
            <mask id="hero-brush" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="24">
                <motion.path
                d={brushUnderline.stroke}
                fill="none"
                stroke="#fff"
                strokeWidth={24}
                initial={{pathLength: 0, opacity: 0}}
                animate={{pathLength: 1, opacity: 1}}
                transition={{
                    pathLength: {duration: reduceMotion ? 0 : 1.2, delay: reduceMotion ? 0 : 1.15, ease: [.65, 0, .35, 1]},
                    opacity: {duration: .01, delay: reduceMotion ? 0 : 1.15},
                }}
                />
            </mask>
            <path d={brushUnderline.outline} mask="url(#hero-brush)" />
        </svg>
    )
}

export default HeroBanner;
