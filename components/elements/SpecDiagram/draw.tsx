import { createContext, useContext, useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '@/utils/index';

// Building blocks for line drawings that trace themselves once `active` turns true.
// Every piece takes a `delay` in seconds so a diagram reads as one continuous gesture.

type Box = {x:number, y:number, width:number, height:number};

const DrawContext = createContext<{active:boolean, box:Box}>({active: false, box: {x: 0, y: 0, width: 0, height: 0}});

// pen-like pace: eases in and out of every line
const PEN:[number, number, number, number] = [.65, 0, .35, 1];

type DiagramProps = {
    active: boolean,
    box: Box,
    label: string,
    className?: string,
    children: React.ReactNode
}

export const Diagram:React.FC<DiagramProps> = ({active, box, label, className, children}) => {
    return (
        <DrawContext.Provider value={{active, box}}>
            <svg
            className={className}
            viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={label}
            >
                {children}
            </svg>
        </DrawContext.Provider>
    )
}

type StrokeProps = {
    d: string,
    delay?: number,
    duration?: number,
    className?: string,
    style?: React.CSSProperties
}

// A line that is traced from its first point to its last.
export const Stroke:React.FC<StrokeProps> = ({d, delay=0, duration=.9, className, style}) => {
    const { active } = useContext(DrawContext);
    const reduceMotion = useReducedMotion();
    const wait = reduceMotion ? 0 : delay;

    return (
        <motion.path
        d={d}
        className={className}
        style={style}
        fill="none"
        initial={{pathLength: 0, opacity: 0}}
        animate={active ? {pathLength: 1, opacity: 1} : {pathLength: 0, opacity: 0}}
        transition={{
            pathLength: {duration: reduceMotion ? 0 : duration, delay: wait, ease: PEN},
            opacity: {duration: .01, delay: wait},
        }}
        />
    )
}

// A dashed line. Its dashes are fixed, so it is uncovered by a mask that gets traced instead.
export const Dashed:React.FC<StrokeProps & {reach?: number}> = ({d, delay=0, duration=.9, className, reach=14}) => {
    const { box } = useContext(DrawContext);
    const maskId = `draw-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

    return (
        <>
            <mask id={maskId} maskUnits="userSpaceOnUse" x={box.x} y={box.y} width={box.width} height={box.height}>
                <Stroke d={d} delay={delay} duration={duration} style={{stroke: '#fff', strokeWidth: reach, strokeLinecap: 'square'}} />
            </mask>
            <path d={d} className={className} fill="none" mask={`url(#${maskId})`} />
        </>
    )
}

// Anything that should simply fade in: marks, dots and text.
export const Reveal:React.FC<{delay?:number, className?:string, children:React.ReactNode}> = ({delay=0, className, children}) => {
    const { active } = useContext(DrawContext);
    const reduceMotion = useReducedMotion();

    return (
        <motion.g
        className={className}
        initial={{opacity: 0}}
        animate={{opacity: active ? 1 : 0}}
        transition={{duration: reduceMotion ? 0 : .7, delay: reduceMotion ? 0 : delay, ease: EASE}}
        >
            {children}
        </motion.g>
    )
}
