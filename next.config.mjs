export default {
  devIndicators: false,
  async redirects() {
    return [{ source: "/", destination: "/az", permanent: false }];
  },
};
