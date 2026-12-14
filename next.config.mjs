/** Arabic is the default language and lives at "/", English at "/en". */
const nextConfig = {
  async rewrites() {
    return [{ source: "/", destination: "/ar" }];
  },
  async redirects() {
    return [{ source: "/ar", destination: "/", permanent: true }];
  },
};
export default nextConfig;
