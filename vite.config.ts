import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ isSsrBuild }) => {
  const mapsApiKey =
    process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '';

  return {
    plugins: [
      react(),
      tailwindcss(),
      ...(!isSsrBuild
        ? [
            VitePWA({
              registerType: 'autoUpdate',
              includeAssets: ['icon.svg', 'apple-touch-icon.png'],
              manifest: {
                id: '/',
                name: 'کام · Kaam — On-Demand Skilled Workers',
                short_name: 'Kaam',
                description:
                  'Real-time skilled worker marketplace in Pakistan with direct Rupee offers, live area tracking, voice notes, and doorstep PIN safety.',
                theme_color: '#045a3e',
                background_color: '#FAFAF9',
                display: 'standalone',
                start_url: '/',
                scope: '/',
                icons: [
                  {
                    src: '/pwa-192x192.png',
                    sizes: '192x192',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/pwa-512x512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/pwa-maskable-512x512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                  },
                ],
              },
              workbox: {
                maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,webp}'],
                globIgnores: ['**/node_modules/**/*', 'assets/aistudio/**', 'src/assets/**'],
                navigateFallback: null,
                navigateFallbackDenylist: [/^\/firebase-messaging-sw\.js$/, /^\/assets\//, /^\/api\//],
                runtimeCaching: [
                  {
                    urlPattern: /\.(?:mp4|webm|ogg)$/i,
                    handler: 'NetworkOnly',
                  },
                  {
                    urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
                    handler: 'CacheFirst',
                    options: {
                      cacheName: 'google-fonts-cache',
                      expiration: {
                        maxEntries: 10,
                        maxAgeSeconds: 60 * 60 * 24 * 365,
                      },
                      cacheableResponse: {
                        statuses: [0, 200],
                      },
                    },
                  },
                  {
                    urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
                    handler: 'CacheFirst',
                    options: {
                      cacheName: 'gstatic-fonts-cache',
                      expiration: {
                        maxEntries: 10,
                        maxAgeSeconds: 60 * 60 * 24 * 365,
                      },
                      cacheableResponse: {
                        statuses: [0, 200],
                      },
                    },
                  },
                ],
              },
              devOptions: {
                enabled: false,
                type: 'module',
              },
            }),
            // Copies src/assets into dist/ so root-relative URLs like
            // "/src/assets/images/..." (e.g. generate_image output) still resolve
            // in production builds. Do not remove.
            {
              name: 'copy-unbundled-src-assets',
              apply: 'build',
              closeBundle(error?: Error): void {
                if (error) {
                  return;
                }
                const rootDir = import.meta.dirname;
                const distDir = path.resolve(rootDir, 'dist');
                const srcAssets = path.resolve(rootDir, 'src/assets');
                const distAssets = path.resolve(distDir, 'src/assets');
                if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
                  fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
                }
              },
            },
          ]
        : []),
    ],
    build: isSsrBuild
      ? {}
      : {
          rolldownOptions: {
            output: {
              manualChunks(id: string) {
                if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
                  return 'react-vendor';
                }
                if (id.includes('firebase/firestore') || id.includes('@firebase/firestore')) {
                  return 'firebase-firestore';
                }
                if (id.includes('firebase/messaging') || id.includes('@firebase/messaging')) {
                  return 'firebase-messaging';
                }
                if (
                  id.includes('firebase/auth') ||
                  id.includes('@firebase/auth') ||
                  id.includes('firebase/app') ||
                  id.includes('@firebase/app')
                ) {
                  return 'firebase-auth';
                }
                if (id.includes('@vis.gl/react-google-maps')) {
                  return 'maps-vendor';
                }
                if (
                  id.includes('node_modules/recharts/') ||
                  id.includes('node_modules/d3-') ||
                  id.includes('node_modules/victory-vendor/')
                ) {
                  return 'recharts-vendor';
                }
                if (id.includes('node_modules/motion/') || id.includes('node_modules/framer-motion/')) {
                  return 'motion-vendor';
                }
                return undefined;
              },
            },
          },
        },
    ssr: {
      noExternal: ['lucide-react'],
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'lucide-react',
        'motion/react',
        'firebase/app',
        'firebase/auth',
        'firebase/firestore',
        'firebase/messaging',
        'firebase/storage',
        '@vis.gl/react-google-maps',
      ],
    },
    define: {
      'import.meta.env.VITE_GOOGLE_MAPS_API_KEY': JSON.stringify(mapsApiKey),
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
