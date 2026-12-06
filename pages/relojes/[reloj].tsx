import { useEffect, useRef, useState } from 'react';
import { NextPageAugmented, ProductType } from 'types';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useAppContext } from "contexts/AppContext";
import { getProductPaths, getProduct } from '@/utils/db';
import { useOnScreen, useCursorParallax, capitalize, getMotionProps, motionTransition, scrollTo, accent, DURATION } from '@/utils/index'
import { ANIMATE_BREAKPOINT } from '@/utils/constants'
import { motion } from 'framer-motion'
import { ParsedUrlQuery } from 'querystring'
import { ProcessVideoAsset } from 'pages';
import Image from 'next/image';
import Head from 'next/head';
import Nav from '@/components/modules/Nav/Nav'
import Footer from '@/components/modules/Footer/Footer'
import FixedProductCta from '@/components/modules/FixedProductCta/FixedProductCta'
import AssetAndText from '@/components/modules/AssetAndText/AssetAndText';
import ArrowCta from '@/components/elements/ArrowCta/ArrowCta';
import TopProductSection from '@/components/modules/TopProductSection/TopProductSection'
import Recommended from '@/components/modules/Recommended/Recommended';
import VideoPlayer from '@/components/modules/VideoPlayer/VideoPlayer';
import WatchDiagram from '@/components/elements/SpecDiagram/WatchDiagram'
import styles from '../../styles/Reloj.module.scss'

const materials = ['cristal', 'madera', 'aluminio']
const recommendedProducts = ["chocolate", "suela", "boom"]

const Reloj:NextPageAugmented<{reloj: ProductType}> = ({reloj}) => {
   
    const { addToCart, setModal } = useAppContext()
    const [showFixedCta, setShowFixedCta] = useState<boolean>(false)
    const imgs = [1,2,3,4].map((item)=> `/relojes/${reloj.name}/reloj-de-madera-artesanal-${reloj.name}-${item}.webp`)
    const addThisToCart = () => addToCart(reloj.name)
    const specsRef = useRef<HTMLDivElement>(null)
    const showVideo = () => setModal(<VideoPlayer src="/institucional.mp4" />)

    return (
        <>
        <Head>
            <title>{capitalize(reloj.name)} | Relojes | Lengas</title>
        </Head>
        <div className={styles.Reloj}>
            <FixedProductCta product={reloj} show={showFixedCta} addToCart={addThisToCart} />
            <TopProductSection imgs={imgs} product={reloj} onCtaIntersect={(isIntersecting)=>setShowFixedCta(!isIntersecting)} addToCart={addThisToCart} onViewSpecs={()=>scrollTo(specsRef, -150)} />
            <div className='container'>
                <AssetAndText title="Hecho acá, *por nosotros*" description="Desde la obtención de materia prima al cepillado, torneado y ensamble de la pieza. Un ciclo productivo que reúne toda una cadena de productores nacionales. Conocé más del proceso." asset={<ProcessVideoAsset />} ctaSection={<div onClick={showVideo}><ArrowCta cta={"Ver mas"} color="gray" /></div>} assetLeft={false} />
            </div>
            <div className={styles.Reloj__slightGray}>
                <div className='container'>
                    <SuiGeneris reloj={reloj.name} />
                    <div className={styles.Reloj__overlapSections}>
                        <AssetAndText title="La función en la *simplicidad*" description="Un reloj que mantiene el cuadrante, bisel y caja unidos en una pieza pura e íntegra. Logrando un frente que enamora." asset={<WatchPartAsset img={`/relojes/${reloj.name}/cuadrante.webp`} />}  assetLeft={false} />
                        <AssetAndText title="Aluminio *aeroespacial*" description="Una fina base de aluminio anodizado le da el toque de clase y elegancia. A su vez otorgando frescura a la muñeca y mayor durabilidad." asset={<WatchPartAsset img={`/relojes/tapa-aluminio.webp`} />} />
                        <AssetAndText title="Pieza *ultra ligera*" description="Ligero e ingrávido, con un peso de tan solo 22grs. Lo suficiente para que no moleste en la muñeca, pero lo necesario para sentirlo parte de tu cuerpo." asset={<WatchPartAsset img={`/relojes/${reloj.name}/ligero.webp`} baseScale={2} />}  assetLeft={false} />
                        <AssetAndText title="Hacemos más con *menos*" description="Queríamos avanzar hacia la simplicidad total, un matrimonio eficiente de forma y función. Replanteando completamente el concepto de hebillas." asset={<WatchPartAsset img={`/relojes/${reloj.name}/correas.webp`} />} />
                    </div>
                </div>
            </div>
            <div ref={specsRef}>
                <WatchSpecs />
            </div>
            <div className="container">
                <Recommended products={recommendedProducts} />
            </div>
        </div>
        </>
    )
}

const WatchPartAsset:React.FC<{img:string, baseScale?:number}> = ({img, baseScale=1}) => {
    const divRef = useRef<HTMLDivElement>(null)
    const isIntersecting = useOnScreen(divRef, ANIMATE_BREAKPOINT);
    const parallax = useCursorParallax();

    return (
        <div 
        className={styles.WatchPartAsset}
        onMouseMove={parallax.onMouseMove}
        >
            <motion.div
            ref={divRef}
            initial={{scale: baseScale * 2}}
            animate={isIntersecting && {scale: baseScale}}
            transition={motionTransition("slow")}
            style={{y: parallax.y, x: parallax.x}}
            whileHover={{scale: baseScale * 0.9}}
            >
                <Image src={img} fill sizes={`(max-width: 800px) 100vw, ${450 * baseScale}px`} style={{ objectFit: "contain" }} alt="Watch part" />
            </motion.div>
        </div>
    )
}

export const TitleWDescription:React.FC<{title:string, description:string}> = ({title, description}) => {
    return (
        <div className={styles.TitleWDescription}>
            <h2>{accent(title)}</h2>
            <div>{description}</div>
        </div>
    )
}
    
interface IParams extends ParsedUrlQuery {
    reloj: string
}

const SuiGeneris:React.FC<{reloj:string}> = ({reloj}) => {

    const [hovering, setHovering] = useState<string>("")
    const divRef = useRef<HTMLDivElement>(null)
    const isIntersecting = useOnScreen(divRef, ANIMATE_BREAKPOINT)
    const hasIntersected = useRef(false)
    const initialAnimationFinished = useRef(false)
    if(isIntersecting && !hasIntersected.current) hasIntersected.current = true;

    function getMaterialImg(material:string) {
        return material === 'madera' ? `/relojes/${reloj}/${material}.png` : `/relojes/${material}.png`
    }

    useEffect(()=>{
        let timeoutId;
        if(hasIntersected.current){
            timeoutId = setTimeout(() => {
                [...materials, ""].forEach((material, i) => { timeoutId = setTimeout(() => { 
                    setHovering(material); 
                    if(i === materials.length) initialAnimationFinished.current = true 
                }, 600 * (i + 1)) })
            }, 750);
        }
    }, [hasIntersected.current])

    return (
        <section className={styles.SuiGeneris}>
            <div>
                <DisAssembly reloj={reloj} hovering={hovering} />
            </div>
            <div ref={divRef}>
                <TitleWDescription 
                title="No dejamos nada al *azar*" 
                description="Representando todos los valores que Lengas simboliza. Como la transparencia, la sustentabilidad y la simplicidad." 
                />
                <div className={styles.SuiGeneris__materiales}>
                    <div>
                        {materials.map((material, i)=>
                        <motion.div
                        animate={(hovering === material && !initialAnimationFinished.current) ? {y: -10} : {y: 0}}
                        key={material}
                        >
                            <motion.div 
                            className={`${styles.SuiGeneris__material} ${styles[`SuiGeneris__material-${material}`]}`}  
                            onMouseEnter={()=>setHovering(material)} 
                            onMouseLeave={()=>setHovering("")} 
                            style={{backgroundImage: `url('${getMaterialImg(material)}')`}}
                            key={material} 
                            {...getMotionProps("stagger", hasIntersected.current, {index: i, delay: .4})}
                            />
                        </motion.div>
                        )}
                    </div>
                    <div>Materiales que te van a encantar</div>
                </div>
            </div>
        </section>
    )
}

const DisAssembly:React.FC<{reloj: string, hovering:string}> = ({reloj, hovering}) => {

    const divRef = useRef<HTMLDivElement>(null)
    const onScreen = useOnScreen(divRef, ANIMATE_BREAKPOINT)
    const [float, setFloat] = useState<boolean>(false)

    useEffect(()=>{
        if(onScreen){
            const timeoutId:ReturnType<typeof setTimeout>  = setTimeout(()=>{
                setFloat(true)
            }, 1700)
            return ()=>clearTimeout(timeoutId)
        }
    }, [onScreen])

    const getY = (material:string) => material === 'cristal' ? -80 : material === 'madera' ? 0 : 80
    const getImg = (material:string) => material === 'cristal' ? `/relojes/cristal.webp` : material === 'madera' ? `/relojes/${reloj}/mecanizado.webp` : `/relojes/tapa.webp`

    return (
        <div className={`${styles.DisAssembly} ${float ? styles['DisAssembly-float'] : ''}`} ref={divRef}>
            {materials.map((material)=>
                <motion.div 
                className={`${hovering !== '' && hovering !== material ? styles['DisAssembly__piece-notHovered'] : ''} ${styles['DisAssembly__piece']} ${styles[`DisAssembly__piece-${material}`]}`}
                initial={{y: 0}}
                animate={onScreen && {y: getY(material)}}
                transition={motionTransition("slow")}
                key={material}
                >
                    {/* far down the page: lazy keeps these from loading ahead of the main photo */}
                    <img src={getImg(material)} loading="lazy" />
                    <Tag hovering={hovering} material={material} />
                </motion.div>
            )}
        </div>
    )
}

const Tag:React.FC<{hovering: string, material: string}> = ({hovering, material}) => {

    const tagSpecs = {
        cristal: "cristal mineral",
        aluminio: "aluminio 6065",
        madera: "madera"
    }

    return (
        <div className={styles.Tag}>
            <motion.div 
            className={styles.tag}
            {...getMotionProps("slideVertical", hovering === material, {value: 8, duration: DURATION.fast})}
            >
                {tagSpecs[material as keyof {}]}
            </motion.div>
        </div>
    )
}

const WatchSpecs:React.FC = () => {

    const divRef1 = useRef<HTMLDivElement>(null)
    const isIntersecting = useOnScreen(divRef1, ANIMATE_BREAKPOINT)
    const divRef2 = useRef<HTMLDivElement>(null)
    const isIntersecting2 = useOnScreen(divRef2, ANIMATE_BREAKPOINT)
    const hasIntersected = useRef(false)
    if(isIntersecting && !hasIntersected.current) hasIntersected.current = true;
    const hasIntersected2 = useRef(false)
    if(isIntersecting2 && !hasIntersected2.current) hasIntersected2.current = true;

    const specs = [
        [{label: 'Correas', value: 'Cuero genuino marron'},
        {label: 'Vidro', value: 'Cristal mineral'}],
        [{label: 'Dorso', value: 'Aluminio anodizado'},
        {label: 'Espesor', value: '9.8mm'}],
        [{label: 'Madera', value: 'Guayubira'},
        {label: 'Peso', value: '22grs'}],
        [{label: 'Rango muñeca', value: '16.3 - 21.1cm'},
        {label: 'Movimiento', value: 'Epson Y121E'}],
    ]

    return (
        <section className={styles.WatchSpecs}>
            <motion.div 
            className={styles.WatchSpecs__asset}
            {...getMotionProps("slideVertical", hasIntersected.current)}
            ref={divRef1}
            >
                <WatchDiagram active={hasIntersected.current} />
            </motion.div>
            <motion.div 
            className={styles.WatchSpecs__specs}
            {...getMotionProps("slideVertical", hasIntersected2.current)}
            ref={divRef2}
            >
                <h2>Especificaciones</h2>
                <div>
                    {specs.map((specRow, i)=>
                        <div className={styles.WatchSpecs__specRow} key={i}>
                            {specRow.map((spec)=>
                                <div className={styles.WatchSpecs__spec} key={spec.label}>
                                    <div>{spec.label}</div>
                                    <div>{spec.value}</div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </motion.div>
        </section>
    )
}

export const getStaticPaths: GetStaticPaths = async () => {
    const paths = await getProductPaths('relojes', 'reloj')
    return {
        paths,
        fallback: false
    };
}

export const getStaticProps: GetStaticProps = async (context) => {
    const { reloj } = context.params as IParams 
    const product = await getProduct(reloj)
    const props = { reloj: product }
    return { props }
}

Reloj.nav = <Nav theme="scrolled" />
Reloj.footer = <Footer />

export default Reloj;