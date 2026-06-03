'use client';

const footerLinks = [
  {
    title: 'Kategoriler',
    links: [
      { name: 'Emlak', href: '/category/emlak' },
      { name: 'Otosatış', href: '/category/otosatış' },
      { name: 'Diğer', href: '/category/diğer' },
    ],
  },
  {
    title: 'Hakkımızda',
    links: [
      { name: 'Blog', href: '/blog' },
      { name: 'Kariyer', href: '/careers' },
      { name: 'Basın', href: '/press' },
      { name: 'İletişim', href: '/contact' },
    ],
  },
  {
    title: 'Yasal',
    links: [
      { name: 'Gizlilik Politikası', href: '/privacy' },
      { name: 'Kullanım Şartları', href: '/terms' },
      { name: 'Çerez Politikası', href: '/cookies' },
    ],
  },
  {
    title: 'Sosyal',
    links: [
      { name: 'Twitter', href: 'https://twitter.com' },
      { name: 'Facebook', href: 'https://facebook.com' },
      { name: 'Instagram', href: 'https://instagram.com' },
      { name: 'LinkedIn', href: 'https://linkedin.com' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100 py-16">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🏠</span>
              <span className="text-xl font-bold">SahibindenClone</span>
            </div>
            <p className="text-gray-400 text-sm">
              Türkiye'nin en güvenilir emlak ve oto pazarı. Her gün binlerce kişi tarafından kullanılıyor.
            </p>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Copyright */}
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 SahibindenClone. Tüm hakları saklıdır.
          </p>

          {/* Download Apps */}
          <div className="flex gap-4">
            <a
              href="#"
              className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              <span>📱</span>
              <span className="text-sm">App Store</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              <span>🤖</span>
              <span className="text-sm">Google Play</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
