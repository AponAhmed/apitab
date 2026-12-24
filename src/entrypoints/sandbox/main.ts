import { startSandbox } from '@/utils/sandboxHost';

/*
 * Manifest "sandbox" page: an opaque-origin page whose CSP permits `new Function`
 * (extension pages forbid it). It talks to the app only through postMessage —
 * no access to extension APIs.
 */
startSandbox();
