import { motion } from "framer-motion";
import Image from 'next/image';
import { accent, getMotionProps, motionTransition } from '@/utils/index';
import ArrowCta from '@/components/elements/ArrowCta/ArrowCta';
import styles from './HeroBanner.module.scss';

type HeroBannerProps = {
    title: string,
    subtitle: string,   
    image: string,
    cta: string,
    onClick: () => void,
}

const HeroBanner:React.FC<HeroBannerProps> = ({title, subtitle, cta, image, onClick}) => {

    return (
        <section 
        className={styles.HeroBanner}
        >
            <div className={styles.text}>
                <motion.h2 
                className={styles.subtitle}
                {...getMotionProps("fade", true, {delay: .3, duration: 1.1})}
                >
                    {subtitle}
                </motion.h2>
                <motion.h1 
                className={styles.title}
                {...getMotionProps("slideVertical", true, {delay: .4, value: 50})}
                >
                    {accent(title)}
                </motion.h1>
                <motion.div 
                onClick={onClick}
                {...getMotionProps("slideVertical", true, {delay: .65, value: 20})}
                >
                    <ArrowCta cta={cta} variant="pill" />
                </motion.div>
            </div>
            <div className={styles.background}>
                <div>
                    <div className={styles.overlay} />
                    <motion.div 
                    className={styles.zoom}
                    initial={{scale: 1.12}}
                    animate={{scale: 1}}
                    transition={motionTransition("slow", {delay: .1})}
                    >
                        <div className={styles.base}>
                            <Image src={image} alt="craftman working" fill style={{ objectFit: "cover" }} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default HeroBanner;
