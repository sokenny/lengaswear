import { useState } from "react";
import { useAppContext } from "contexts/AppContext";
import { motion } from "framer-motion";
import { accent } from "@/utils/index";
import VideoPlayer from "../VideoPlayer/VideoPlayer";
import styles from './BilleteraPromote.module.scss';

const BilleteraPromote:React.FC = () => {

    const { setModal } = useAppContext();
    const showVideo = () => setModal(<VideoPlayer src="/billeteras/promo-billetera.mp4" />)
    const [previewSrc, setPreviewSrc] = useState("");

    return (
        <motion.section 
        className={styles.BilleteraPromote} onClick={showVideo}
        onViewportEnter={()=>setPreviewSrc("/billeteras/preview-promo-billetera.mp4")}
        >
            <div className={styles.content}>
                <h3>{accent("Mucho *menos* que una billetera")}</h3>
                <div className={styles.cta}>
                    <span className={styles.play}>
                        <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8L1 15V1L13 8Z" fill="currentColor" />
                        </svg>
                    </span>
                    VER VIDEO
                </div>
            </div>            
            <div className={styles.overlay}></div>
            <div className={styles.videoPreview}>
                <video 
                poster="/billeteras/poster-promo-billetera.webp"
                autoPlay={true}
                playsInline={true}
                controls={false}
                muted={true}
                loop={true}
                src={previewSrc || undefined}
                />
            </div>
        </motion.section>
    )
}

export default BilleteraPromote;
