import { NextPage } from "next"
import { useState, useRef, useEffect } from "react";
import { useOnScreen, scrollTo, useIsMobile } from "@/utils/index";
import { TestimonialsType } from "types";
import { useAppContext } from "contexts/AppContext";
import ArrowCta from "@/components/elements/ArrowCta/ArrowCta";
import HeroBanner from "@/components/modules/HeroBanner/HeroBanner";
import FeaturedCategories from "@/components/modules/FeaturedCategories/FeaturedCategories";
import AssetAndText from "@/components/modules/AssetAndText/AssetAndText";
import StoreInfo from "@/components/modules/StoreInfo/StoreInfo";
import HeroStripe from "@/components/modules/HeroStripe/HeroStripe";
import Gallery from "@/components/modules/Gallery/Gallery";
import Testimonials from "@/components/modules/Testimonials/Testimonials";
import Newsletter from "@/components/modules/Newsletter/Newsletter";
import VideoPlayer from "@/components/modules/VideoPlayer/VideoPlayer";
import BilleteraPromote from "@/components/modules/BilleteraPromote/BilleteraPromote";
import styles from '../styles/Home.module.scss';

const testimonials:TestimonialsType = [
    {stars: 5, quote: `"Son lo más, quedé como una reina con el regalo. Quería que fuera originalm autóctono, elegante, colmaron mis expectativas y a quién se lo regalé. Simplemente gracias por un momento especial."`, name: "@patriciadiserio", location: ""},
    {stars: 5, quote: `"Recibí mi reloj y me encanta. Me parece fantástico que fabriquen estas bellísimas piezas. Los saludo contenta con mi súper reloj."`, name: "Mercedes", location: ""},
    {stars: 5, quote: `"Los super felicito! Amo mi reloj (se los compré hace 2 años) y todo lo que él representa. Me encantó verlos en Triple impacto TV!! Son un ejemplo!"`, name: "@brujamoderna_zpilar9", location: ""},
    {stars: 5, quote: `"Mis hijos me regalaron un hermoso reloj Lengas. Me encanta. Los felicito por lo que hacen."`, name: "Ana Matilde Valero", location: ""},
    {stars: 5, quote: `"Llegó justo en mi cumpleaños. Los felicito por el trabajo que hacen: hermoso el reloj, es arte."`, name: "Sebastián Sneibrun", location: ""},
    {stars: 5, quote: `"Lo compre y la verdad SUPERA LAS FOTOS.. muy lindos, puntual la entrega, una presentación espectacular...felicitaciones."`, name: "@edgardo.d.cardoso", location: ""},
    {stars: 5, quote: `"Desde hace varios años soy la feliz usuaria de uno de sus relojes. El mío funciona a las mil maravillas."`, name: "Patricia Dalla Fontana", location: ""},
    {stars: 5, quote: `"Me encanta la onda, me siento orgulloso de tener un lengas..."`, name: "@luciogut1970", location: ""},
    {stars: 5, quote: `"Hermoso reloj. En vivo es un sueño!"`, name: "@inviernodel88", location: ""},
    {stars: 5, quote: `"Compré un Tesh hace un tiempo y estoy muy contento, impresionado con la calidad de la madera."`, name: "Santiago Infante Lopez", location: ""},
    {stars: 5, quote: `"Excelso producto, metódica dedicación. Encantado con el reloj. Mis felicitaciones!"`, name: "@mariano_delsel83", location: ""},
    {stars: 5, quote: `"Ya recibí el paquete y está buenísimo. Un producto único, bello y de una calidad excelente."`, name: "Oscar Brunelli", location: ""},
    {stars: 5, quote: `"Es tremendo el nivel de calidad que tienen, mucho talento lo de ustedes!"`, name: "@pablo_g_ciz", location: ""},
    {stars: 5, quote: `"Recibí el reloj y me encanta. Es hermoso. Felicitaciones."`, name: "Silvia Diaz", location: ""},
    {stars: 5, quote: `"Recibí en perfectas condiciones mi hermoso reloj. Muchas gracias."`, name: "Patty Serrano", location: ""},
    {stars: 5, quote: `"Ya lo tengo. Muy hermoso lo que hacen, muchas gracias."`, name: "Paula Monetto", location: "Villa María, Córdoba"},
    {stars: 5, quote: `"Compré una billetera hace años y fue la mejor que vi. Me encanta, necesito una igual."`, name: "Franco Luna", location: ""},
    {stars: 5, quote: `"Ya lo tengo. Muchas gracias, es un bello producto."`, name: "Christian de Elorriaga", location: ""},
]

const Home: NextPage = () => {

    const isMobile = useIsMobile();
    const productsRef = useRef<HTMLDivElement>(null)
    const { setModal } = useAppContext();
    const showVideo = () => setModal(<VideoPlayer src="/institucional.mp4" />)

    return (
        <div className={styles.Home}>
            <HeroBanner title="*artesanales*" subtitle="Piezas de tiempo" cta="Ver productos" image={`/banners/piezas-artesanales-2${isMobile ? '-mobile' : ''}.webp`} onClick={()=>scrollTo(productsRef, -50)} />
            <div className="container" ref={productsRef}>
                <FeaturedCategories />
                <BilleteraPromote />
                <StoreInfo />
                <AssetAndText title="Hecho acá, *por nosotros*" description="Desde la obtención de materia prima al cepillado, torneado y ensamble de la pieza. Un ciclo productivo que reúne toda una cadena de productores nacionales. Conocé más del proceso." asset={<ProcessVideoAsset />} ctaSection={<div onClick={showVideo}><ArrowCta cta={"Ver mas"} color="gray" /></div>} />
            </div>
            <HeroStripe 
            title="Plantas un *árbol*" 
            description={<>En conjunto con la fundacion ReforestArg estamos ayudando a restaurar areas degradadas de Patagonia.</>}
            cta="Leer más" 
            image="/bosque-de-lengas.webp" 
            extraText={<>Empezamos con un concepto muy romántico y ambicioso. Por cada compra plantamos un árbol. Al día de hoy donamos el 5% de cada venta a la reforestación de bosques nativos. Esto promedia alrededor de 1 árbol cada 3 productos vendidos. Conocé a la fundación que hace todo esto posible: <a href="https://www.reforestarg.org.ar/" target="_blank" rel="noreferrer" style={{fontWeight: 500}} >ReforestArg.</a></>}
            />
            <div className="container">
                <Gallery />
            </div>
            <Testimonials testimonials={testimonials} />
            <div className="container">
                <Newsletter />
            </div>
        </div>
    )
}

export const ProcessVideoAsset:React.FC = () => {
    const videoRef = useRef<HTMLDivElement>(null);
    const isOnScreen = useOnScreen(videoRef);
    const [src, setSrc] = useState<string>("");
    useEffect(()=>{
        if(isOnScreen && src === "") setSrc("/relojes/process.mp4")
    }, [isOnScreen])
    return (
        <div className={styles.ProcessVideoAsset} data-component="ProcessVideoAsset" ref={videoRef}>
            <video src={src || undefined} poster="/relojes/process-placeholder.webp" autoPlay muted loop playsInline></video>
        </div>
    )
}

export default Home;