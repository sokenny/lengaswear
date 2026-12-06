import { useRef } from 'react';
import { motion } from 'framer-motion';
import { capitalize, useOnScreen, getMotionProps, accent } from '@/utils/index';
import { ProductType } from 'types';
import { useAppContext } from 'contexts/AppContext';
import { ANIMATE_BREAKPOINT } from '@/utils/constants';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Recommended.module.scss';

const Recommended:React.FC<{products: string[]}> = ({products}) => {

    const { store } = useAppContext();
    const h2Ref = useRef<HTMLHeadingElement>(null);
    const isIntersecting = useOnScreen(h2Ref, ANIMATE_BREAKPOINT * 1.2);
    const hasIntersected = useRef(false)
    if(isIntersecting && !hasIntersected.current) hasIntersected.current = true;
    const recommendedProducts:(ProductType | undefined)[] = products.map((prdName)=> store.products.find((prd:any)=>prd.name.toLowerCase() === prdName.toLowerCase()))

    return (
        <section className={styles.Recommended}>
            <div>
                <h2 ref={h2Ref}>{accent("También te puede *interesar*")}</h2>
            </div>
            <div className={styles.recommendeds}>
                {recommendedProducts.map((product, i)=>
                product &&
                <motion.div 
                {...getMotionProps("stagger", hasIntersected.current, {index: i, delay: .1})}
                className={styles.item}
                key={product.name} 
                >
                    <Link href={`/${product.category}/${product.name}`}>
                        <div>
                            <div className={styles.image}>
                                <Image fill sizes="(max-width: 800px) 60vw, 33vw" style={{ objectFit: product.category === 'relojes' ? 'cover' : 'contain' }} src={`/${product.category}/${product.name}/recommended.webp`} alt={product.name} />
                            </div>
                            <div className={styles.info}>
                                <h3>{capitalize(product.name)}</h3>
                                <div>${product.price}</div>
                            </div>
                        </div>
                    </Link>
                </motion.div>
                )}
            </div>
        </section>
    )
}

export default Recommended;