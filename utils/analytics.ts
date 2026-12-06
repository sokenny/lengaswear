// Google Analytics and the Meta Pixel: about 385 KB of scripts.
// They wait until the page has finished loading, so they do not share the connection
// and the processor with the page itself. The cost: a visit that ends before they
// start is not counted.
//
// Both record the page view when they start and again on every change of page inside
// the site; they detect those changes on their own, so nothing here has to report them.

const GA_ID = 'G-NECCVG6BBS';
const PIXEL_IDS = ['762992960699339', '3311718925582817'];

// Longest the tags wait, counted from when the app starts. Covers slow connections,
// where the page can take much longer than this to finish loading.
const MAX_WAIT_MS = 8000;

// Once the page has loaded, longest wait for the browser to have a free moment.
const IDLE_TIMEOUT_MS = 2000;

// The visitor is already using the page: there is nothing left to wait for.
const INTERACTIONS = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'];

type Fbq = {
    (...args: unknown[]): void,
    callMethod?: (...args: unknown[]) => void,
    queue: unknown[][],
    push: Fbq,
    loaded: boolean,
    version: string,
}

declare global {
    interface Window {
        dataLayer?: unknown[],
        fbq?: Fbq,
        _fbq?: Fbq,
    }
}

let started = false;

function loadScript(src: string) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
}

function startGoogleAnalytics() {
    const dataLayer = window.dataLayer = window.dataLayer || [];
    // Google's script only reads commands queued as `arguments` objects, not as arrays.
    function gtag(..._command: unknown[]) {
        dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', GA_ID);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
}

function startMetaPixel() {
    // Commands wait in `queue` until Meta's script loads and takes over through `callMethod`.
    const fbq = function (...args: unknown[]) {
        if (fbq.callMethod) {
            fbq.callMethod(...args);
        } else {
            fbq.queue.push(args);
        }
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;

    PIXEL_IDS.forEach((id) => fbq('init', id));
    fbq('track', 'PageView');
    loadScript('https://connect.facebook.net/en_US/fbevents.js');
}

function start() {
    if (started) return;
    started = true;
    startGoogleAnalytics();
    startMetaPixel();
}

/**
 * Starts the tags at the first of: the visitor interacts with the page, the page has
 * finished loading and the browser is idle, or `MAX_WAIT_MS` has passed.
 * Returns a function that cancels the wait.
 */
export function startTagsWhenPageIsReady(): () => void {
    if (started) return () => {};

    const cancels: (() => void)[] = [];
    const cancel = () => cancels.splice(0).forEach((fn) => fn());
    const run = () => {
        cancel();
        start();
    };

    const listenerOptions = { capture: true, passive: true };
    INTERACTIONS.forEach((name) => {
        window.addEventListener(name, run, listenerOptions);
        cancels.push(() => window.removeEventListener(name, run, listenerOptions));
    });

    const whenIdle = () => {
        // Safari has no requestIdleCallback
        if (typeof window.requestIdleCallback === 'function') {
            const id = window.requestIdleCallback(run, { timeout: IDLE_TIMEOUT_MS });
            cancels.push(() => window.cancelIdleCallback(id));
        } else {
            const id = window.setTimeout(run, 200);
            cancels.push(() => window.clearTimeout(id));
        }
    };
    if (document.readyState === 'complete') {
        whenIdle();
    } else {
        window.addEventListener('load', whenIdle, { once: true });
        cancels.push(() => window.removeEventListener('load', whenIdle));
    }

    const deadline = window.setTimeout(run, MAX_WAIT_MS);
    cancels.push(() => window.clearTimeout(deadline));

    return cancel;
}
