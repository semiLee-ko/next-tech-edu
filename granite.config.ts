import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
    appName: 'homo-deus',
    brand: {
        displayName: '호모 데우스',
        primaryColor: '#00ff00',
        icon: 'https://via.placeholder.com/512x512/000000/00ff00?text=HD',
        bridgeColorMode: 'basic',
    },
    web: {
        host: '0.0.0.0',
        port: 5173,
        commands: {
            dev: 'vite',
            build: 'vite build',
        },
    },
    permissions: [],
    webViewProps: {
        type: 'partner',
    },
    outdir: 'dist',
});
