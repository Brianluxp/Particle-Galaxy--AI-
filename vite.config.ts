import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import compression from 'vite-plugin-compression'

export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'production'
  return {
    // 基础路径
    base: env.VITE_BASE_URL || '/',

    // 解析别名
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    },

    // 插件配置
    plugins: [
      vue(),
      // Gzip/Brotli 压缩
      isProduction && compression({
        algorithm: 'gzip',
        ext: '.gz'
      }),
      isProduction && compression({
        algorithm: 'brotliCompress',
        ext: '.br'
      })
    ].filter(Boolean),

    css: {
      preprocessorOptions: {
        scss: {
          // 静默 @import 弃用警告
          silenceDeprecations: ['import'],
          // 或者使用 quietDeps 静默依赖项的警告
          quietDeps: true
        }
      }
    },

    // 开发服务器配置
    server: {
      port: parseInt(env.VITE_PORT || '5173'),
      host: env.VITE_HOST || 'localhost',
      open: env.VITE_OPEN_BROWSER === 'true',

      // 代理配置（开发环境）
      proxy: env.VITE_USE_PROXY === 'true' ? {
        '/api': {
          target: env.VITE_API_BASE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      } : undefined
    },

    // 构建配置
    build: {
      target: 'es2015',
      minify: isProduction ? 'terser' : 'esbuild',
      terserOptions: isProduction ? {
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      } : {},

      // 资源文件处理
      assetsInlineLimit: 4096,
      chunkSizeWarningLimit: 1000,

      // 输出目录
      outDir: 'dist',
      assetsDir: 'assets',

      // 分包策略
      rollupOptions: {
        output: {
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
          manualChunks: {
            vendor: ['vue', 'vue-router', 'pinia'],
            ui: ['element-plus'],
            utils: ['lodash-es', 'axios', 'dayjs']
          }
        }
      }
    }
  }
})