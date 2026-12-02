import { useRef } from "react";
import { motion } from 'framer-motion';
import { ANIMATE_BREAKPOINT } from '@/utils/constants';
import { useOnScreen, getMotionProps } from "@/utils/index";
import { BrushIconName } from "@/utils/icons/brush";
import BrushIcon from "@/components/elements/BrushIcon/BrushIcon";
import styles from './StoreInfo.module.scss';

export const perkItems:{icon:BrushIconName, title: string, text:string}[] = [
    {icon: "returns", title: 'Devolución gratuita', text: 'hasta 7 días tras realizada tu compra.'},
    {icon: "shipping", title: 'Envío gratis', text: 'a todo el país.'},
    {icon: "safePurchase", title: 'Compra segura', text: 'mediante Mercadopago.'},
    {icon: "safe", title: 'Garantía', text: 'por 12 meses en caso de cualquier falla.'},
]

const StoreInfo:React.FC = () => {

    const divRef = useRef<HTMLDivElement>(null)
    const isIntersecting = useOnScreen(divRef, ANIMATE_BREAKPOINT);
    const hasIntersected = useRef(false)
    if(isIntersecting && !hasIntersected.current) hasIntersected.current = true;

    return (
        <section className={styles.StoreInfo}>
            <div className={styles.info} ref={divRef}>
                {perkItems.map((item, i)=>
                    <motion.div 
                    className={styles.item} key={item.title}
                    {...getMotionProps("slideVertical", hasIntersected.current, {delay: (i+1)*.15})}
                    >
                        <div className={styles.icon}>
                            <BrushIcon name={item.icon} size={44} color="gold" drawn={hasIntersected.current} delay={.35 + i*.15} />
                        </div>
                        <div>
                            <div>{item.title}</div>
                            <div>{item.text}</div>
                        </div>
                    </motion.div>
                )
                }
            </div>
            <div className={styles.image}></div>            
        </section>
    )
}

export default StoreInfo;