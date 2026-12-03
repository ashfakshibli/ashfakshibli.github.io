/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for GitHub Pages (https://ashfakshibli.github.io).
  // Pages cannot run a Node server or send custom response headers, so the
  // Content-Security-Policy lives in a <meta> tag in src/app/layout.tsx.
  output: 'export',
  images: {
    unoptimized: true
  }
};

export default nextConfig;
