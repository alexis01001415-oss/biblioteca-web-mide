const nextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  output: 'export',
  images: { unoptimized: true },
  poweredByHeader: false,
  trailingSlash: true,
}

export default nextConfig
