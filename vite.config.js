import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import defaultSettings from './src/settings'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'

function resolve(dir) {
  return fileURLToPath(new URL(dir, import.meta.url))
}

const name = defaultSettings.title || '后台管理系统' // 标题

const port = process.env.port || process.env.npm_config_port || 80 // 端口
console.log('process.env.NODE_ENV', process.env.NODE_ENV)
const mode = process.env.NODE_ENV || 'development'
const args = process.argv

const isTest = args.find((item) => item === 'staging')
// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  // 部署生产环境和开发环境下的URL。
  build: {
    outDir: `jarlichina-admin-web-${isTest ? 'test' : 'prod'}`,
    assetsDir: 'static'
  },
  assetsDir: 'static',
  lintOnSave: false,
  // 如果你不需要生产环境的 source map，可以将其设置为 false 以加速生产环境构建。
  productionSourceMap: false,
  // webpack-dev-server 相关配置
  devServer: {
    host: '0.0.0.0',
    port: port,
    proxy: {
      '/jarli-admin-api': {
        target: `https://test-api.jarlichina.com`,
        changeOrigin: true
      }
    },
    disableHostCheck: true
  },
  server: { host: '0.0.0.0' },
  css: {
    // css预处理器
    preprocessorOptions: {
      scss: {
        // 引入 mixin.scss 这样就可以在全局中使用 mixin.scss中预定义的变量了
        // 给导入的路径最后加上 ;
        variables: '@import "@/styles/index.scss";'
      }
    }
  },
  resolve: {
    name: name,
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@stores': fileURLToPath(new URL('./src/stores', import.meta.url)),
      '@apis': fileURLToPath(new URL('./src/api', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
      '@views': fileURLToPath(new URL('./src/views', import.meta.url))
    }
  },
  plugins: [
    vue(),
    createSvgIconsPlugin({
      // 指定缓存文件
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons/svg')],
      // 指定symbolId格式
      symbolId: 'icon-[dir]-[name]'
    })
  ],
  chainWebpack(config) {
    // set preserveWhitespace
    config.module
      .rule('vue')
      .use('vue-loader')
      .loader('vue-loader')
      .tap((options) => {
        options.compilerOptions.preserveWhitespace = true
        return options
      })
      .end()

    config.when(process.env.NODE_ENV === 'development', (config) =>
      config.devtool('cheap-source-map')
    )

    config.when(process.env.NODE_ENV !== 'development', (config) => {
      config
        .plugin('ScriptExtHtmlWebpackPlugin')
        .after('html')
        .use('script-ext-html-webpack-plugin', [
          {
            inline: /runtime\..*\.js$/
          }
        ])
        .end()
      config.optimization.splitChunks({
        chunks: 'all',
        cacheGroups: {
          libs: {
            name: 'chunk-libs',
            test: /[\\/]node_modules[\\/]/,
            priority: 10,
            chunks: 'initial' // only package third parties that are initially dependent
          },
          commons: {
            name: 'chunk-commons',
            test: resolve('src/components'), // can customize your rules
            minChunks: 3, //  minimum common number
            priority: 5,
            reuseExistingChunk: true
          }
        }
      })
      config.optimization.runtimeChunk('single')
    })
  },
  define: {
    'process.env': loadEnv(mode, process.cwd())
  }
})
