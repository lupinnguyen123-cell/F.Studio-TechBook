import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // .data/: số tiền AI + trạng thái bảo trì khi chạy máy. Máy chủ ghi file này sau mỗi
      // lượt AI — không bỏ qua thì Vite tải lại cả trang và mất kết quả vừa tra.
      watch: { ignored: ['**/.data/**'] },
    },
  };
});
