import 'dotenv/config'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development the React app (5173) forwards API and upload requests to Express (4000).
const api = 'http://127.0.0.1:' + (Number(process.env.API_PORT) || 4000)
const proxy = {
  '/api': api,
  '/uploads': api,
}

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy }, // `npm run preview` needs the API too
})
