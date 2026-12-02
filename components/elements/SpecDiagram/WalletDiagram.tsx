import { Diagram, Stroke, Dashed, Reveal } from './draw';
import { TREE_PATH, TREE_CENTER, WORDMARK_PATHS } from './art';
import styles from './SpecDiagram.module.scss';

// The wallet open (left) and closed (right) with its measurements.
// One centimetre is 64 units of the drawing.
const BOX = {x: 50, y: 10, width: 1770, height: 940};
const TOP = 148;
const BOTTOM = 814;
const OPEN = {left: 199, fold: 628, pocket: 798, right: 1143};
const CLOSED = {left: 1208, right: 1664};
const MIDDLE = (TOP + BOTTOM) / 2;
const POCKET_TOP = 386;

const openCenter = (OPEN.left + OPEN.fold) / 2;
const closedCenter = (CLOSED.left + CLOSED.right) / 2;

const tree = (x:number, y:number, scale=1) => `translate(${x} ${y}) scale(${scale}) translate(${-TREE_CENTER.x} ${-TREE_CENTER.y})`;

type Measure = {
    text: string,
    bracket: string,
    tick: string,
    x: number,
    y: number,
    vertical?: boolean
}

// brackets sit 26 units away from the wallet; a short tick points at each label
const measures:Measure[] = [
    {text: '14.7 cm', bracket: `M${OPEN.left} 122V98H${OPEN.right}V122`, tick: 'M671 98V72', x: 671, y: 52},
    {text: '7.25 cm', bracket: `M${CLOSED.left} 122V98H${CLOSED.right}V122`, tick: `M${closedCenter} 98V72`, x: closedCenter, y: 52},
    {text: '10.5 cm', bracket: `M1690 ${TOP}H1714V${BOTTOM}H1690`, tick: `M1714 ${MIDDLE}H1740`, x: 1774, y: MIDDLE, vertical: true},
    {text: '5.5 cm', bracket: `M${OPEN.right} 840V864H${OPEN.pocket}V840`, tick: 'M970.5 864V890', x: 970.5, y: 936},
    {text: '6.7 cm', bracket: `M${OPEN.fold} 840V864H${OPEN.left}V840`, tick: `M${openCenter} 864V890`, x: openCenter, y: 936},
    {text: '6.6 cm', bracket: `M172 ${BOTTOM}H148V${POCKET_TOP}H172`, tick: 'M148 600H122', x: 88, y: 600, vertical: true},
]

// `rotated` is the phone view where the whole drawing is turned a quarter to the left.
// The side labels turn with it so that no text ends up upside down.
const WalletDiagram:React.FC<{active:boolean, rotated?:boolean}> = ({active, rotated=false}) => {
    return (
        <Diagram
        active={active}
        box={BOX}
        className={`${styles.diagram} ${styles.wallet}`}
        label="Medidas de la billetera: abierta 14.7 cm de ancho por 10.5 cm de alto, cerrada 7.25 cm de ancho. Bolsillo izquierdo de 6.7 por 6.6 cm y bolsillo derecho de 5.5 cm."
        >
            {/* open and closed outlines */}
            <Stroke
            className={styles.object}
            d={`M${OPEN.left + 36} ${TOP}H${OPEN.right - 36}A36 36 0 0 1 ${OPEN.right} ${TOP + 36}V${BOTTOM - 36}A36 36 0 0 1 ${OPEN.right - 36} ${BOTTOM}H${OPEN.left + 36}A36 36 0 0 1 ${OPEN.left} ${BOTTOM - 36}V${TOP + 36}A36 36 0 0 1 ${OPEN.left + 36} ${TOP}Z`}
            duration={1.5}
            />
            <Stroke
            className={styles.object}
            d={`M${CLOSED.left + 10} ${TOP}H${CLOSED.right - 36}A36 36 0 0 1 ${CLOSED.right} ${TOP + 36}V${BOTTOM - 36}A36 36 0 0 1 ${CLOSED.right - 36} ${BOTTOM}H${CLOSED.left + 10}A10 10 0 0 1 ${CLOSED.left} ${BOTTOM - 10}V${TOP + 10}A10 10 0 0 1 ${CLOSED.left + 10} ${TOP}Z`}
            delay={.3}
            duration={1.3}
            />

            {/* fold and pockets */}
            <Dashed className={styles.dashed} d={`M${OPEN.fold} ${TOP}V${BOTTOM}`} delay={1} duration={.7} reach={30} />
            <Dashed className={styles.dashed} d={`M${OPEN.left} ${POCKET_TOP + 28}L${OPEN.left + 28} ${POCKET_TOP}H${OPEN.fold - 28}L${OPEN.fold} ${POCKET_TOP + 28}`} delay={1.25} duration={.7} reach={30} />
            <Dashed className={styles.dashed} d={`M841 ${TOP}L${OPEN.pocket} ${TOP + 54}V${BOTTOM - 54}L841 ${BOTTOM}`} delay={1.4} duration={.8} reach={30} />

            {/* brand marks */}
            <Reveal delay={1.6} className={styles.mark}>
                <path d={TREE_PATH} transform={tree(openCenter, 274.5)} />
                <g transform="translate(.7 0)">
                    {WORDMARK_PATHS.map((d, i)=> <path d={d} key={i} />)}
                </g>
                <text className={styles.stamp} x={openCenter} y={737} textAnchor="middle">· IND ARG ·</text>
            </Reveal>
            <Reveal delay={1.75} className={styles.mark}>
                <path d={TREE_PATH} transform={tree(closedCenter, 648.7, 1.2)} />
            </Reveal>

            {/* measurements */}
            {measures.map((measure, i)=> {
                const delay = 1.9 + i * .12;
                return (
                    <g key={measure.text}>
                        <Stroke className={styles.dim} d={measure.bracket} delay={delay} duration={.8} />
                        <Stroke className={styles.dim} d={measure.tick} delay={delay + .55} duration={.25} />
                        <Reveal delay={delay + .65}>
                            <g transform={`translate(${measure.x} ${measure.y})`}>
                                <text
                                className={`${styles.label} ${measure.vertical ? styles.turning : ''}`}
                                textAnchor="middle"
                                dominantBaseline={measure.vertical ? "central" : undefined}
                                style={measure.vertical ? {transform: `rotate(${rotated ? 90 : -90}deg)`} : undefined}
                                >
                                    {measure.text}
                                </text>
                            </g>
                        </Reveal>
                    </g>
                )
            })}
        </Diagram>
    )
}

export default WalletDiagram;
