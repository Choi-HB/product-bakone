import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        terms: resolve(__dirname, 'terms.html'),
        'dest-paris-eiffel-tower': resolve(__dirname, 'destinations/paris-eiffel-tower.html'),
        'dest-swiss-alps': resolve(__dirname, 'destinations/swiss-alps.html'),
        'dest-new-york-times-square': resolve(__dirname, 'destinations/new-york-times-square.html'),
        'dest-tokyo-shibuya': resolve(__dirname, 'destinations/tokyo-shibuya.html'),
        'dest-kyoto': resolve(__dirname, 'destinations/kyoto.html'),
        'dest-rome-colosseum': resolve(__dirname, 'destinations/rome-colosseum.html'),
        'dest-seoul-gyeongbokgung': resolve(__dirname, 'destinations/seoul-gyeongbokgung.html'),
        'dest-london-big-ben': resolve(__dirname, 'destinations/london-big-ben.html'),
      }
    }
  }
});
