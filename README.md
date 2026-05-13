# React Movie App

React ve Vite ile gelistirilmis film kesif uygulamasi. Uygulama TMDB API uzerinden populer filmleri, film detaylarini, oyunculari ve benzer filmleri listeler. Kullanici filmleri izleme listesine ekleyebilir ve tema tercihi localStorage ile saklanir.

## Ozellikler

- Populer filmleri listeleme
- Film arama
- Film detay sayfasi
- Oyuncular ve benzer filmler bolumleri
- Izleme listesi ekleme/cikarma
- Light/dark tema secimi
- Form validasyon ornekleri

## Kullanilan Teknolojiler

- React
- Vite
- React Router
- Bootstrap
- Bootstrap Icons
- ESLint

## Kurulum

Projeyi klonladiktan sonra bagimliliklari yukleyin:

```bash
npm install
```

`.env.example` dosyasini `.env` olarak kopyalayin ve TMDB API key degerinizi ekleyin:

```bash
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

Gelistirme sunucusunu baslatin:

```bash
npm run dev
```

## Komutlar

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Notlar

- Gercek `.env` dosyasi repoya eklenmemelidir.
- Uygulamanin film verilerini gosterebilmesi icin gecerli bir TMDB API key gerekir.
