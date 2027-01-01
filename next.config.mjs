export default {
  output: process.env.VERCEL ? undefined : "standalone",
  poweredByHeader: false,
  devIndicators: false,
  experimental: { cpus: 3 },
  async headers() {
    if (process.env.NODE_ENV === "development") return [];
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "Strict-Transport-Security": "max-age=31536000",
          "X-Frame-Options": "DENY",
          "Cross-Origin-Opener-Policy": "same-origin",
          "Cross-Origin-Resource-Policy": "same-origin",
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer",
          "Permissions-Policy":
            "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};
