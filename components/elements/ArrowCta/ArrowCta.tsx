import { arrow } from '@/utils/icons';
import styles from './ArrowCta.module.scss';

type ArrowCtaProps = {
    cta: string,
    color?: string,
    variant?: "link" | "pill",
}

const ArrowCta:React.FC<ArrowCtaProps> = ({cta, color="white", variant="link"}) => {
    return (
        <div className={`${styles.ArrowCta} ${styles[`ArrowCta-${color}`] ?? ''} ${styles[`ArrowCta-${variant}`]}`}>
            <div className={styles.label}>{cta}</div>
            <div className={styles.circle}>{arrow(16, "current")}</div>
        </div>
    )
}

export default ArrowCta;
