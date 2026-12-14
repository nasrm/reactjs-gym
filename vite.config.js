import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/reactjs-gym/', // served from https://nasrm.github.io/reactjs-gym/
  plugins: [react()],
})
