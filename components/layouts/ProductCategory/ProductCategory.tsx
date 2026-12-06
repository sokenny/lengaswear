import { ProductType } from 'types';
import { motion } from 'framer-motion';
import { formatNumber, getMotionProps, motionTransition, capitalize, useIsMobile, accent, STAGGER } from '@/utils/index';
import Link from 'next/link';
import Image from 'next/image';
import styles from './ProductCategory.module.scss';

type ProductCategoryProps = {
    title:string,
    description: string,
    products: ProductType[]
}

// The title and the grid enter with CSS (see the stylesheet), so the page is readable
// with the first paint instead of waiting for JavaScript.
const ProductCategory:React.FC<ProductCategoryProps> = ({title, description, products}) => {
    return (
        <div className={styles.ProductCategory}>
            <div className={styles.container}>
                <main>
                    <div className={styles.header}>
                        <h1>
                            {accent(title)}
                        </h1>
                        <h2>
                            {description}
                        </h2>
                    </div>
                    <section 
                    className={styles.products}
                    >
                        {products.map((product, i)=>
                            <div 
                            className={styles.item}
                            style={{animationDelay: `${.2 + i * STAGGER}s`}}
                            key={product.name}
                            >
                                {/* the first row is on screen when the page loads */}
                                <ProductItem product={product} aboveTheFold={i < 2} />
                            </div>
                        )}
                    </section>
                </main>
            </div>
        </div>
    )
}

type ProductItemProps = {
    product: ProductType,
    aboveTheFold?: boolean
}

const ProductItem:React.FC<ProductItemProps> = ({product, aboveTheFold=false}) => {

    const isMobile = useIsMobile();

    return (
        <Link href={`${product.category}/${product.name}`}>
                <div className={styles.ProductItem}>
                    <div className={styles.ProductItem__overlay} />
                    <div className={styles.ProductItem__image}>
                        <Image 
                        src={`/${product.category}/${product.name}/thumbnail.webp`} 
                        fill 
                        sizes="50vw"
                        loading={aboveTheFold ? "eager" : "lazy"}
                        fetchPriority={aboveTheFold ? "high" : "auto"}
                        style={{ objectFit: "cover" }} 
                        alt={product.name} 
                        />
                    </div>
                    <div className={styles.ProductItem__label}>
                        <h3>{capitalize(product.name)}</h3>
                        <span className={styles.rule} />
                        {product.price === product.sellingPrice ? 
                        <div className={styles.price}>${formatNumber(product.price)}</div>
                        :
                        <div className={styles.wDiscount}>
                            <div className={styles.price}>
                                <div>
                                    ${formatNumber(product.price)}
                                </div>
                                <motion.div 
                                className={styles.lineThrough} 
                                initial={{width: 0}}
                                animate={{width: isMobile ? 50 : 60}}
                                transition={motionTransition("base", {delay: .5})}
                                />
                            </div>
                            <motion.div 
                            className={styles.sellingPrice}
                            {...getMotionProps("slideVertical", true, {value:-10, delay: .8, duration: .6})}
                            >
                                ${formatNumber(product.sellingPrice)}
                            </motion.div>
                        </div>
                        }
                    </div>
                </div>
        </Link>
    )
}

export default ProductCategory
