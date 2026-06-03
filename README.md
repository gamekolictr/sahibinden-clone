# Sahibinden Clone - Micro Frontend Architecture

Modern web teknolojileri ile geliştirilmiş, sahibinden.com benzeri bir emlak ve otosatış platformu.

## 🏗️ Mimari Yapı

Bu proje **Micro Frontend** mimarisine dayalıdır. Vanilla Web Components ve Module Federation kullanarak modüler ve ölçeklenebilir bir yapı sunar.

```
sahibinden-clone/
├── packages/
│   ├── web-components/          # Paylaşılan Web Components kütüphanesi
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── button/
│   │   │   │   ├── card/
│   │   │   │   ├── search-bar/
│   │   │   │   └── modal/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── main-app/                 # Next.js ana uygulama
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   └── styles/
│   │   ├── next.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── shared-utils/             # Paylaşılan utility fonksiyonlar
│       ├── src/
│       │   ├── types/
│       │   ├── constants/
│       │   ├── helpers/
│       │   └── index.ts
│       ├── package.json
│       └── tsconfig.json
│
├── pnpm-workspace.yaml
├── package.json
├── .gitignore
└── README.md
```

## 🛠️ Teknoloji Stack

- **Frontend Framework**: Next.js 14+ (App Router)
- **UI Framework**: React 18+
- **Styling**: Tailwind CSS 3+
- **Language**: TypeScript
- **Web Components**: Vanilla Web Components
- **Package Manager**: pnpm
- **Monorepo**: pnpm Workspaces

## 📦 Paketler

### web-components
Tüm projeler tarafından kullanılacak Vanilla Web Components kütüphanesi.
- **Button** - Çeşitli türlerde buton bileşeni
- **Card** - İlan kartları için bileşen
- **SearchBar** - Arama barı bileşeni
- **Modal** - Modal dialog bileşeni
- TypeScript ile tip güvenliği
- CSS3 ile styling

### main-app
Ana Next.js uygulaması. Kullanıcı arayüzü ve routing'i yönetir.
- Anasayfa
- Kategori sayfaları
- Düzen ve navigasyon
- SSR/SSG desteği

### shared-utils
Paylaşılan utility fonksiyonlar ve sabitler.
- API helpers
- Type definitions
- Constants (kategoriler, sabit değerler)
- Formatter fonksiyonlar (fiyat, tarih vb.)

## 🚀 Başlangıç

### Gereksinimler
- Node.js 18+
- pnpm 8+

### Kurulum

```bash
# Repository'yi klonla
git clone https://github.com/gamekolictr/sahibinden-clone.git
cd sahibinden-clone

# pnpm yükle (eğer yüklü değilse)
npm install -g pnpm

# Bağımlılıkları yükle
pnpm install

# Geliştirme sunucusunu başlat
pnpm dev
```

Uygulama `http://localhost:3000` adresinde açılacaktır.

## 📝 Proje Durumu

🚧 **İnşaat Aşamasında**

- [x] Monorepo yapısı
- [x] pnpm Workspaces setup
- [x] Web Components kütüphanesi (temel bileşenler)
- [x] Next.js ana uygulama
- [x] TypeScript konfigürasyonu
- [x] Tailwind CSS setup
- [ ] Ana sayfa
- [ ] Kategori sayfaları
- [ ] İlan listeleme ve detay
- [ ] Arama ve filtreleme
- [ ] Micro Frontend (Module Federation)
- [ ] Backend API
- [ ] Kullanıcı sistemi

## 📄 Lisans

MIT

## 👤 Geliştirici

[gamekolictr](https://github.com/gamekolictr)
