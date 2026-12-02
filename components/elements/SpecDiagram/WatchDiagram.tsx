import { Diagram, Stroke, Reveal } from './draw';
import { TREE_PATH, TREE_CENTER } from './art';
import styles from './SpecDiagram.module.scss';

// Front view of the watch with its measurements. All numbers are in the 504x498 grid of the drawing.
const BOX = {x: -12, y: 0, width: 504, height: 498};
const CENTER = {x: 250, y: 262};
const CASE_RADIUS = 84;
const DIAL_RADIUS = 72;
const STRAP = {left: 208, right: 292, top: 42, bottom: 482, meetsCase: 72.7};

const circle = (r:number) => `M${CENTER.x} ${CENTER.y - r}A${r} ${r} 0 1 1 ${CENTER.x} ${CENTER.y + r}A${r} ${r} 0 1 1 ${CENTER.x} ${CENTER.y - r}`;

// point on the dial at a given hour and distance from the centre
const atHour = (hour:number, r:number) => {
    const angle = hour * 30 * Math.PI / 180;
    return {
        x: Math.round((CENTER.x + Math.sin(angle) * r) * 100) / 100,
        y: Math.round((CENTER.y - Math.cos(angle) * r) * 100) / 100
    }
}

const hourMarks = Array.from({length: 12}, (_, hour) => {
    const from = atHour(hour, hour % 3 === 0 ? 43 : 47);
    const to = atHour(hour, 62);
    return `M${from.x} ${from.y}L${to.x} ${to.y}`;
})

const crown = atHour(4, CASE_RADIUS + 6.5);

const WatchDiagram:React.FC<{active:boolean}> = ({active}) => {
    return (
        <Diagram
        active={active}
        box={BOX}
        className={`${styles.diagram} ${styles.watch}`}
        label="Medidas del reloj: largo total 23 cm, ancho de la correa 20 mm, diámetro 40 mm, corona alineada a las 4hs."
        >
            {/* case and dial */}
            <Stroke className={styles.object} d={circle(CASE_RADIUS)} duration={1.2} />
            <Stroke className={styles.detail} d={circle(DIAL_RADIUS)} delay={.2} duration={1} />

            {/* strap, traced away from the case */}
            <Stroke
            className={styles.object}
            d={`M${STRAP.left} ${CENTER.y - STRAP.meetsCase}V${STRAP.top + 8}Q${STRAP.left} ${STRAP.top} ${STRAP.left + 8} ${STRAP.top}H${STRAP.right - 8}Q${STRAP.right} ${STRAP.top} ${STRAP.right} ${STRAP.top + 8}V${CENTER.y - STRAP.meetsCase}`}
            delay={.55}
            duration={1}
            />
            <Stroke
            className={styles.object}
            d={`M${STRAP.right} ${CENTER.y + STRAP.meetsCase}V${STRAP.bottom - 8}Q${STRAP.right} ${STRAP.bottom} ${STRAP.right - 8} ${STRAP.bottom}H${STRAP.left + 8}Q${STRAP.left} ${STRAP.bottom} ${STRAP.left} ${STRAP.bottom - 8}V${CENTER.y + STRAP.meetsCase}`}
            delay={.55}
            duration={1}
            />

            {/* hour marks, one after the other around the dial */}
            {hourMarks.map((d, hour)=>
                <Stroke className={styles.detail} d={d} key={hour} delay={.95 + hour * .045} duration={.45} />
            )}

            <Reveal delay={1.4}>
                <path
                className={styles.solid}
                d={TREE_PATH}
                transform={`translate(${CENTER.x} ${CENTER.y - 26}) scale(.2) translate(${-TREE_CENTER.x} ${-TREE_CENTER.y})`}
                />
                <circle className={styles.solid} cx={CENTER.x} cy={CENTER.y} r={3} />
            </Reveal>

            {/* crown at 4 o'clock */}
            <g transform={`translate(${crown.x} ${crown.y}) rotate(30)`}>
                <Stroke className={styles.object} d="M-5 -4.5Q-5 -6.5 -3 -6.5H3Q5 -6.5 5 -4.5V4.5Q5 6.5 3 6.5H-3Q-5 6.5 -5 4.5Z" delay={1.5} duration={.5} />
            </g>

            {/* measurements */}
            <Stroke className={styles.dim} d="M132 42H120V482H132" delay={1.6} duration={.9} />
            <Stroke className={styles.dim} d="M208 30V20H292V30" delay={1.75} duration={.6} />
            <Stroke className={styles.dim} d="M374 178H386V346H374" delay={1.9} duration={.7} />
            <Stroke className={styles.dim} d="M336 320V396" delay={2.05} duration={.5} />

            <Reveal delay={2.1}>
                <text className={styles.label} x={106} y={259} textAnchor="end">Largo total</text>
                <text className={styles.value} x={106} y={278} textAnchor="end">23 cm</text>
            </Reveal>
            <Reveal delay={2.2}>
                <text className={styles.label} x={306} y={19}>Ancho de la correa</text>
                <text className={styles.value} x={306} y={38}>20 mm</text>
            </Reveal>
            <Reveal delay={2.3}>
                <text className={styles.label} x={400} y={259}>Diámetro</text>
                <text className={styles.value} x={400} y={278}>40 mm</text>
            </Reveal>
            <Reveal delay={2.4}>
                <text className={styles.label} x={328} y={418}>Corona</text>
                <text className={styles.value} x={328} y={437}>Alineada a las 4hs</text>
            </Reveal>
        </Diagram>
    )
}

export default WatchDiagram;
