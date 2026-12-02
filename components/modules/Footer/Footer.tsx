import { instagram } from "@/utils/icons";
import { INSTAGRAM_LINK } from "@/utils/constants";
import { useAppContext } from "contexts/AppContext";
import Link from "next/link";
import VideoPlayer from "../VideoPlayer/VideoPlayer";
import styles from './Footer.module.scss';

const Footer:React.FC = () => {

    const { setModal } = useAppContext();
    const showVideo = () => setModal(<VideoPlayer src="/institucional.mp4" />)

    return (
        <footer className={styles.Footer}>
            <div className={styles.logo}>
                <Link href="/">
                    <img src="/lengas.png" alt="Lengas" />
                </Link>
            </div>
            <div className={styles.links}>
                <ul>
                    <li>Sobre nosotros</li>
                    <li onClick={showVideo}>Nuestra historia</li>
                    <a href="https://www.reforestarg.org.ar/" target="_blank" rel="noreferrer">
                        <li>ReforestArg</li>
                    </a>
                    <li onClick={showVideo}>Procesos</li>
                </ul>
                <ul>
                    <li>Productos</li>
                    <Link href="/billeteras">
                        <li>Billeteras</li>
                    </Link>
                    <Link href="/relojes">
                        <li>Relojes</li>
                    </Link>
                    <Link href="/carrito">
                        <li>Carrito</li>
                    </Link>
                </ul>
                <ul>
                    <li>Soporte</li>
                    <Link href="/terminos">
                        <li>FAQ</li>
                    </Link>
                    <Link href="/terminos">
                        <li>Políticas de devolución</li>
                    </Link>
                    <Link href="/terminos">
                        <li>Garantía</li>
                    </Link>
                    <li>Contactanos</li>
                </ul>
            </div>
            <div className={styles.social}>
                <div>¿Tenés alguna duda?</div>
                <div>
                    Envianos un mail a 
                    <br />
                    <a href="mailto:lengaswear@gmail.com">lengaswear@gmail.com</a>
                </div>
                <div className={styles.seguinos}>
                    <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">
                        Seguinos! <div className={styles.ig}>{instagram(19, "cream")}</div>
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer;