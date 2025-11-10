# BebasPutar Mobile App

Aplikasi mobile React Native dengan Expo untuk BebasPutar.id

## Fitur

- ✅ Splash Screen dengan animasi
- ✅ Welcome/Onboarding Screen
- ✅ Login Screen dengan opsi social login
- ✅ Login dengan Password
- ✅ Home Screen dengan berbagai section musik
- ✅ Data dummy untuk pengembangan

## Teknologi

- React Native
- Expo Router
- TypeScript
- Expo Linear Gradient

## Instalasi

1. Install dependencies:
```bash
npm install
# atau
yarn install
```

2. Jalankan aplikasi:
```bash
npm start
# atau
yarn start
```

3. Scan QR code dengan Expo Go app atau tekan:
   - `a` untuk Android emulator
   - `i` untuk iOS simulator
   - `w` untuk web browser

## Struktur Proyek

```
bebasPutarApp/
├── app/                    # Halaman aplikasi (Expo Router)
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Entry point
│   ├── splash.tsx         # Splash screen
│   ├── welcome.tsx        # Welcome/Onboarding
│   ├── login.tsx          # Login screen
│   ├── login-password.tsx # Login dengan password
│   └── home.tsx           # Home screen
├── components/             # Komponen reusable
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── SocialButton.tsx
│   ├── PlaylistCard.tsx
│   ├── MixCard.tsx
│   └── AlbumCard.tsx
├── constants/              # Konstanta
│   ├── theme.ts           # Tema warna dan styling
│   └── dummyData.ts       # Data dummy
└── assets/                 # Assets (images, fonts, dll)
```

## Warna Tema

- **Primary**: Cyan/Turquoise (#00D9FF)
- **Background**: Hitam (#000000)
- **Text**: Putih (#FFFFFF)
- **Card**: Dark Grey (#1A1A1A)

## Catatan

Aplikasi ini menggunakan data dummy untuk tahap pengembangan. Integrasi dengan API dapat dilakukan di kemudian hari.

