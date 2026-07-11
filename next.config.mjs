/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
  // NB : la redirection www -> apex est gérée par Vercel (domaine principal),
  // PAS ici. Un redirect host dans next.config entre en conflit avec la
  // redirection de domaine Vercel et crée une boucle infinie. Voir README.
  async redirects() {
    return [
      // Il n'y a plus de page « liste d'exemples » : un seul exemple est
      // présenté (l'assistant email). On redirige l'ancienne URL vers lui.
      {
        source: "/exemples",
        destination: "/exemples/assistant-email",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
