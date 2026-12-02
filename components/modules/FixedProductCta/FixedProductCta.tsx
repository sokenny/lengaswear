import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from 'contexts/AppContext';
import { formatNumber, motionTransition } from '@/utils/index';
import { ProductType } from 'types';
import AddToCart from '@/components/elements/AddToCart/AddToCart';
import styles from './FixedProductCta.module.scss';

type FixedProductCtaProps = {
    product:ProductType, 
    show:boolean,
    addToCart: () => boolean,
}

const FixedProductCta:React.FC<FixedProductCtaProps> = ({product, show, addToCart}) => {

    const { scrolledBottom } = useAppContext();

    return  (
        <AnimatePresence>
        {(show && !scrolledBottom) &&
            <motion.div 
            className={styles.FixedProductCta}
            initial={{y: 40, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: 40, opacity: 0, transition: motionTransition("fast")}}
            transition={motionTransition("base")}
            >
                <div>
                    <div className={styles.productInfo}>
                        <h1>{product.name}</h1>
                        {product.price === product.sellingPrice ?
                            <div>${formatNumber(product.sellingPrice)}</div>
                        :
                        <>
                            <div className={styles.price}>${formatNumber(product.price)}</div>
                            <div className={styles.sellingPrice}>${formatNumber(product.sellingPrice)}</div>
                        </>
                        }
                    </div>
                    <div className={styles.ctas}>
                        <AddToCart onClick={addToCart} product={product.name} />
                    </div>
                </div>
            </motion.div>
        }
        </AnimatePresence>
    )
}

export default FixedProductCta;