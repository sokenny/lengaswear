import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { colors, EASE } from '@/utils/index';
import { brushIcons, BrushIconName } from '@/utils/icons/brush';

type BrushIconProps = {
    name: BrushIconName,
    size?: number,
    color?: string,
    // Leave undefined for a static icon. With a boolean the icon stays hidden
    // until it becomes true and then paints itself stroke by stroke.
    drawn?: boolean,
    delay?: number,
}

const STROKE_DURATION = .5;
const STROKE_GAP = .28;

const BrushIcon:React.FC<BrushIconProps> = ({name, size=24, color="gold", drawn, delay=0}) => {

    const maskId = `brush-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
    const reduceMotion = useReducedMotion();
    const icon = brushIcons[name];
    const fill = colors[color as keyof {}];

    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            {drawn !== undefined &&
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
                    {icon.strokes.map((d, i)=> {
                        const strokeDelay = reduceMotion ? 0 : delay + i * STROKE_GAP;
                        return (
                            <motion.path
                            key={i}
                            d={d}
                            stroke="#fff"
                            strokeWidth={9}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{pathLength: 0, opacity: 0}}
                            animate={drawn ? {pathLength: 1, opacity: 1} : {pathLength: 0, opacity: 0}}
                            transition={{
                                pathLength: {duration: reduceMotion ? 0 : STROKE_DURATION, ease: EASE, delay: strokeDelay},
                                opacity: {duration: .01, delay: strokeDelay},
                            }}
                            />
                        )
                    })}
                </mask>
            }
            <path d={icon.outline} fill={fill} mask={drawn !== undefined ? `url(#${maskId})` : undefined} />
        </svg>
    )
}

export default BrushIcon;
