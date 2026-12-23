import path from 'node:path';
import express, { Router } from 'express';
import helmet from 'helmet';

const MAPS = ['https://maps.googleapis.com', 'https://maps.gstatic.com', 'https://*.googleapis.com'];
const RAZORPAY = ['https://api.razorpay.com', 'https://checkout.razorpay.com'];

/**
 * Serves the built web app next to the API, so one service gives the browser a
 * single origin. The headers mirror deployment/configs/nginx.conf.
 */
export function serveFrontend(dir: string): Router {
  const router = Router();
  router.use((req, res, next) => {
    if (req.path.startsWith('/api/') || req.path === '/api') return next('router');
    res.setHeader('Permissions-Policy', 'geolocation=(self), camera=(self), microphone=()');
    next();
  });
  router.use(
    helmet({
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
      crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
      frameguard: { action: 'deny' },
      contentSecurityPolicy: {
        useDefaults: false,
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", 'https://maps.googleapis.com', 'https://checkout.razorpay.com'],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'blob:', 'https://*.tile.openstreetmap.org', ...MAPS],
          fontSrc: ["'self'", 'data:'],
          connectSrc: ["'self'", 'ws:', 'wss:', 'https://maps.googleapis.com', 'https://api.razorpay.com', 'https://lumberjack.razorpay.com'],
          frameSrc: RAZORPAY,
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          frameAncestors: ["'none'"],
        },
      },
    }),
  );
  router.use('/assets', express.static(path.join(dir, 'assets'), { immutable: true, maxAge: '1y', index: false, fallthrough: false }));
  router.use(express.static(dir, { setHeaders: (res) => res.setHeader('Cache-Control', 'no-cache') }));
  router.get('/{*path}', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(dir, 'index.html'));
  });
  return router;
}
