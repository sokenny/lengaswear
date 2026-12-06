import { useEffect, useLayoutEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { AnimatePresence, MotionConfig, PresenceContext, motion, useIsPresent } from 'framer-motion';
import MainLayout from '@/components/layouts/MainLayout';
import smoothscroll from 'smoothscroll-polyfill';
import TagManager from 'react-gtm-module';
import { AppProvider } from 'contexts/AppContext';
import { motionTransition } from '@/utils/index';
import { Manrope } from 'next/font/google';
import localFont from 'next/font/local';
import type { AppProps } from 'next/app';
import '../styles/Globals.scss';

// Fonts are self-hosted and preloaded by next/font. The styles read them through
// --font-manrope and --font-silk, defined on :root below.
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '400', '500'],
  display: 'swap',
});

// Titles only use the light weight, regular and italic.
const silkSerif = localFont({
  src: [
    { path: '../styles/fonts/SilkSerif-Light.woff2', weight: '300', style: 'normal' },
    { path: '../styles/fonts/SilkSerif-LightItalic.woff2', weight: '300', style: 'italic' },
  ],
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

interface CustomAppProps extends Omit<AppProps, "Component"> {
  Component: AppProps["Component"] & { nav?: React.ReactNode, footer?: React.ReactNode };
}

// Scroll que tenía la ventana justo antes del último cambio de ruta.
const leavingScroll:{current: number | null} = {current: null};

const PageFrame:React.FC<{children: React.ReactNode}> = ({children}) => {

  const frameRef = useRef<HTMLDivElement>(null);
  const isPresent = useIsPresent();

  useLayoutEffect(()=>{
    // Next lleva el scroll arriba en el mismo commit en que cambia la ruta, mientras la página saliente
    // todavía se está desvaneciendo: se la desplaza esa distancia para que no salte de lugar.
    if(isPresent || leavingScroll.current === null) return;
    const delta = window.scrollY - leavingScroll.current;
    leavingScroll.current = null;
    if(frameRef.current && delta !== 0){
      frameRef.current.style.transform = `translateY(${delta}px)`;
    }
  }, [isPresent])

  return (
    <div ref={frameRef}>
      {/* sin esto, cada elemento animado de la página saliente corre su propia salida y demora el cambio */}
      <PresenceContext.Provider value={null}>
        {children}
      </PresenceContext.Provider>
    </div>
  )
}

function MyApp({ Component, pageProps }: CustomAppProps) {

  const router = useRouter();

  useEffect(()=>{
    const saveScroll = () => { leavingScroll.current = window.scrollY }
    router.events.on('beforeHistoryChange', saveScroll);
    return () => router.events.off('beforeHistoryChange', saveScroll);
  }, [router.events])

  useEffect(()=> {
    smoothscroll.polyfill();
    TagManager.initialize({gtmId: 'GTM-TMXKLTQ'})
  }, [])

  useEffect(()=>{
    TagManager.dataLayer({
      dataLayer: {
        event: 'pageview',
        pagePath: router.pathname,
      },
    });
  }, [router.pathname])

  return (
    <MotionConfig reducedMotion="user" transition={motionTransition("base")}>
      <style jsx global>{`
        :root {
          --font-manrope: ${manrope.style.fontFamily};
          --font-silk: ${silkSerif.style.fontFamily};
        }
      `}</style>
      <AppProvider>
        <MainLayout nav={Component.nav} footer={Component.footer}>
          {/* popLayout saca del flujo a la página saliente: la nueva ocupa su lugar de inmediato
              y el scroll (incluido el de "atrás" del navegador) se comporta igual que sin transición */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
            key={router.pathname}
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, transition: motionTransition("fast")}}
            transition={motionTransition("base")}
            >
              <PageFrame>
                <Component {...pageProps} />
              </PageFrame>
            </motion.div>
          </AnimatePresence>
        </MainLayout>
      </AppProvider>
    </MotionConfig>
  )
}

export default MyApp