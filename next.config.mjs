/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.NEXT_PUBLIC_DESKTOP === '1' ? { output: 'export' } : {}),
  turbopack: {
    rules: {
      '*.md': { loaders: ['./markdown-loader.cjs'], as: '*.js' },
    },
  },
  webpack(config) {
    config.module.rules.push({ test: /\.md$/, type: 'asset/source' })
    return config
  },
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
 
}

export default nextConfig
