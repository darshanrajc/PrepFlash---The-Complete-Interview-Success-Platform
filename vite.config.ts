import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Custom dev middleware for high-definition natural human TTS
const devTtsPlugin = () => ({
  name: 'dev-tts-plugin',
  configureServer(server: any) {
    server.middlewares.use(async (req: any, res: any, next: any) => {
      if (req.url && req.url.startsWith('/api/tts')) {
        try {
          const parsedUrl = new URL(req.url, 'http://localhost:8080');
          const text = (parsedUrl.searchParams.get('text') || '').trim();
          const lang = (parsedUrl.searchParams.get('lang') || 'en-US').trim();
          if (!text) {
            res.statusCode = 400;
            return res.end(JSON.stringify({ error: 'Text required' }));
          }
          const textChunk = text.slice(0, 200);
          const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(lang)}&client=tw-ob&q=${encodeURIComponent(textChunk)}`;
          const upstream = await fetch(ttsUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            },
          });
          if (!upstream.ok) {
            res.statusCode = upstream.status;
            return res.end(JSON.stringify({ error: 'TTS upstream failed' }));
          }
          const buffer = await upstream.arrayBuffer();
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          return res.end(Buffer.from(buffer));
        } catch (e: any) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: e.message }));
        }
      }
      next();
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      '/api/internships': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/api/generate': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/api/mux': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/api/analyze-resume': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      }
    }
  },
  plugins: [
    react(),
    devTtsPlugin(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@features": path.resolve(__dirname, "./src/features"),
      "@interview": path.resolve(__dirname, "./src/features/interview"),
      "@chat-practice": path.resolve(__dirname, "./src/features/chat-practice"),
      "@profile": path.resolve(__dirname, "./src/features/profile"),
      "@aptitude": path.resolve(__dirname, "./src/features/aptitude"),
      "@jobs": path.resolve(__dirname, "./src/features/jobs"),
      "@community": path.resolve(__dirname, "./src/features/community"),
      "@learning": path.resolve(__dirname, "./src/features/learning"),
      "@projects": path.resolve(__dirname, "./src/features/projects"),
      "@resume": path.resolve(__dirname, "./src/features/resume"),
      "@behavioral": path.resolve(__dirname, "./src/features/behavioral"),
      "@news": path.resolve(__dirname, "./src/features/news"),
      "@prep-kit": path.resolve(__dirname, "./src/features/prep-kit"),
      "@shared": path.resolve(__dirname, "./src/shared"),
      "@core": path.resolve(__dirname, "./src/core"),
      "@components": path.resolve(__dirname, "./src/shared/components"),
      "@layouts": path.resolve(__dirname, "./src/shared/layouts"),
      "@hooks": path.resolve(__dirname, "./src/shared/hooks"),
      "@utils": path.resolve(__dirname, "./src/shared/utils"),
      "@services": path.resolve(__dirname, "./src/core/services"),
      "@types": path.resolve(__dirname, "./src/core/types"),
      "@auth": path.resolve(__dirname, "./src/core/auth"),
      "@config": path.resolve(__dirname, "./src/core/config"),
      "@constants": path.resolve(__dirname, "./src/core/constants"),
    },
  },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React ecosystem
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // UI components library
          'ui-radix': [
            '@radix-ui/react-accordion', '@radix-ui/react-alert-dialog',
            '@radix-ui/react-avatar', '@radix-ui/react-checkbox',
            '@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-label', '@radix-ui/react-popover',
            '@radix-ui/react-progress', '@radix-ui/react-select',
            '@radix-ui/react-separator', '@radix-ui/react-slider',
            '@radix-ui/react-switch', '@radix-ui/react-tabs',
            '@radix-ui/react-toast', '@radix-ui/react-tooltip',
          ],
          // Animation
          'motion': ['framer-motion'],
          // Firebase
          'firebase': ['firebase/app', 'firebase/auth', 'firebase/firestore', 'firebase/storage'],
          // AI SDKs
          'ai-sdk': ['@google/generative-ai', '@google/genai', '@ai-sdk/google'],
          // Charts and data visualization
          'charts': ['recharts'],
          // Face detection (large)
          'face-api': ['face-api.js'],
        }
      }
    }
  }
}));
