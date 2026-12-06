import { useRef, useState, useMemo, ReactNode, useEffect } from 'react'
import { useScrollPosition, useOnScreen, useIsMobile, formatNumber, specs, productPageCopy, STAGGER } from '@/utils/index'
import { returns, shipping, safePurchase, safe } from "@/utils/icons";
import { ProductType, SpecType } from 'types';
import Image from 'next/image';
import { TitleWDescription } from 'pages/relojes/[reloj]';
import AddToCart from '@/components/elements/AddToCart/AddToCart';
import styles from './TopProductSection.module.scss';
import ColoresCarrousel from '../ColoresCarrousel/ColoresCarrousel';

type TopProductSectionProps = {
    product: ProductType,
    imgs: string[],
    onCtaIntersect: (isIntersecting: boolean) => void,
    addToCart: () => boolean,
    onViewSpecs?: ()=>void
}

const TopProductSection:React.FC<TopProductSectionProps> = ({imgs, product, onCtaIntersect, addToCart, onViewSpecs}) => {

    const isMobile = useIsMobile();
    const scrollPosition = useScrollPosition()
    const lastPicRef = useRef<HTMLDivElement>(null)
    const picOnScreen = useOnScreen(lastPicRef)
    const ctaRefMobile = useRef<HTMLDivElement>(null)
    const ctaRefDesktop = useRef<HTMLDivElement>(null)
    const ctaOnScreen = useOnScreen(isMobile ? ctaRefMobile : ctaRefDesktop)
    const [lockAt, setLockAt] = useState<number>(0)
    const thisSpecs:SpecType[] = specs.filter((spec)=>spec.products.includes(product.name))

    useEffect(()=>{
        onCtaIntersect(ctaOnScreen)
    }, [onCtaIntersect, ctaOnScreen, isMobile])

    useEffect(()=>{
        if(lastPicRef.current !== null){
            const lockPosition:number = window.pageYOffset + lastPicRef.current.getBoundingClientRect().top - window.innerHeight
            if((lockAt === 0 && picOnScreen) || window.pageYOffset >= lockPosition) setLockAt(lockPosition);
        }
    }, [scrollPosition, picOnScreen, lockAt])

    function shouldLockHeader():boolean{
        return (picOnScreen || scrollPosition > lockAt) && lockAt !== 0
    }

    // The gallery is full width on phones and half the page on desktop.
    const gallerySizes = "(max-width: 800px) 100vw, 50vw";

    return (
            <section className={styles.TopProductSection}>
                <div className={styles.TopProductSection__gallery}>
                    {product.category === 'billeteras' &&
                    <div className={styles.TopProductSection__carousel}>
                        <ColoresCarrousel billetera={product.name} aboveTheFold />
                    </div>
                    }
                    {imgs.slice(product.category === 'billeteras' ? 1 : 0, 3).map((img, i)=> {
                        // on watch pages the first photo fills the screen when the page loads
                        const isMainPhoto = i === 0 && product.category !== 'billeteras';
                        return (
                            <div key={img} className={isMainPhoto ? styles.TopProductSection__withInfo : undefined}>
                                {isMainPhoto && <TopMobileInfo product={product} ctaRef={ctaRefMobile} specs={thisSpecs} addToCart={addToCart} /> }
                                <Image 
                                src={img} 
                                fill 
                                sizes={gallerySizes}
                                loading={isMainPhoto ? "eager" : "lazy"}
                                fetchPriority={isMainPhoto ? "high" : "auto"}
                                style={{ objectFit: "cover" }} 
                                key={img} 
                                alt={product.name} 
                                />
                            </div>
                        )
                    })}
                    <div ref={lastPicRef}>
                        <div>
                            <Image src={imgs[3]} fill sizes={gallerySizes} style={{ objectFit: "cover" }} alt={product.name} />
                        </div>
                        <div>
                            <TitleWDescription 
                            title={productPageCopy[product.category][product.name][0].title}
                            description={productPageCopy[product.category][product.name][0].description}
                            />
                        </div>
                    </div>
                </div>
                <div className={`${styles.TopProductSection__headerInfo} desktop`} style={shouldLockHeader() ? {top: lockAt, position: "absolute"} : undefined}>
                    <div>
                        {/* enters with CSS, so the name and price show with the first paint */}
                        <div
                        ref={ctaRefDesktop}
                        className={styles.TopProductSection__enter}
                        >
                            <h1>{product.name}</h1>
                            <div className={styles.TopProductSection__description}>
                                <div>{product.description}</div>
                            </div>
                            <div className={styles.TopProductSection__specs}>
                                {thisSpecs.map((spec)=>
                                    <span key={spec.label}>{spec.label} <strong>{spec.value}</strong></span>
                                )}
                            </div>
                            {product.price === product.sellingPrice ? 
                            <div className={styles.TopProductSection__price}>${formatNumber(product.price)}</div>
                            :
                            <div className={styles.wDiscount}>
                                <div className={styles.price}>${formatNumber(product.price)}</div>
                                <div className={styles.sellingPrice}>${formatNumber(product.sellingPrice)}</div>
                            </div>
                            }
                            <AddToCart onClick={addToCart} product={product.name} />
                            <div className={styles.TopProductSection__verMas}>
                                <div onClick={onViewSpecs}>Ver especificaciones</div>
                            </div>
                        </div>
                        <PurchaseInfo />
                    </div>
                </div>
            </section>
    )
}

const TopMobileInfo:React.FC<{product: ProductType, ctaRef:any, specs: SpecType[], addToCart:()=>boolean}> = ({product, ctaRef, specs, addToCart}) => {
    return (
        <div 
        className={`mobile ${styles.TopProductSection__mobileInfo}`} 
        ref={ctaRef}
        >
            <div className={styles.TopProductSection__namePrice}>   
                <div>
                    <h1>{product.name}</h1>
                    {product.price === product.sellingPrice ?
                    <div>${formatNumber(product.price)}</div>
                    :
                    <div className={styles.wDiscount}>
                        <div className={styles.price}>${formatNumber(product.price)}</div>
                        <div className={styles.sellingPrice}>${formatNumber(product.sellingPrice)}</div>
                    </div>
                    }
                </div>
            </div>
            <div className={styles.TopProductSection__description}>
                <div>{product.description}</div>
                <div className={styles.TopProductSection__specs}>
                    {specs.map((spec)=>
                        <span key={spec.label}>{spec.label} <strong>{spec.value}</strong></span>
                    )}
                </div>
                <AddToCart onClick={addToCart} product={product.name} />
            </div>
        </div>
    )
}

const PurchaseInfo:React.FC = () => {
    
    const items:{icon:ReactNode, text: string}[] = useMemo(()=>[
        {icon: returns(26, "gray"), text: 'Devoluciones hasta 7 días tras realizada tu compra.'},
        {icon: shipping(26, "gray"), text: 'Envíos gratis a todo el país.'},
        {icon: safePurchase(26, "gray"), text: 'Compra segura mediante crédito, débito o efectivo.'},
        {icon: safe(26, "gray"), text: 'Garantía por 12 meses en caso de cualquier falla.'},
    ], [])

    return (
        <div className={styles.PurchaseInfo}>
            {items.map((item, i)=>
                <div 
                className={styles.PurchaseInfo__item} 
                style={{animationDelay: `${.3 + i * STAGGER}s`}}
                key={item.text}
                >
                    <div>{item.icon}</div>
                    <div>{item.text}</div>
                </div>
            )}
        </div>
    )
} 

export default TopProductSection;