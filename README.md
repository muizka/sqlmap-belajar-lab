# Lab Belajar SQLMap

Website latihan SQL Injection yang sengaja rentan, untuk belajar `sqlmap`
dengan aman di deployment milikmu sendiri.

## Isi proyek

```
index.html        -> Home, Tutorial, Demo Login, Demo Pencarian, Disclaimer
api/login.js       -> Endpoint POST rentan (auth bypass, UNION-based)
api/search.js      -> Endpoint GET rentan (paling mudah ditarget sqlmap)
api/_db.js         -> Database in-memory (alasql, pure JavaScript) + data dummy
package.json       -> Dependency alasql
```

## Cara deploy ke Vercel

1. Upload semua file di folder ini ke repo GitHub baru (pertahankan struktur
   foldernya — `api/` harus persis di root repo).
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import repo
   tadi.
3. Biarkan semua pengaturan default (Vercel otomatis mengenali folder `api/`
   sebagai Serverless Functions). Klik **Deploy**.
4. Setelah selesai, kamu akan dapat URL seperti
   `https://nama-proyekmu.vercel.app`.
5. Buka tab **Tutorial SQLMap** di website-nya untuk perintah sqlmap siap
   pakai, tinggal ganti URL dengan domain Vercel kamu.

## Akun dummy yang tersedia untuk latihan

| username | password        | role  |
|----------|-----------------|-------|
| admin    | SuperRahasia123 | admin |
| budi     | password123     | user  |
| siti     | qwerty123       | user  |

Coba dump tabel `users` lewat sqlmap dan bandingkan hasilnya dengan tabel di
atas — kalau cocok, berarti serangannya berhasil.

## Catatan penting

- Database dibuat ulang (in-memory) setiap kali fungsi serverless "cold
  start", jadi data akan reset dari waktu ke waktu. Ini normal untuk lab
  latihan.
- Jangan pernah menyalin pola `_db.js` / `login.js` / `search.js` ke proyek
  nyata — gunakan *parameterized query* / ORM yang aman.
- Jalankan sqlmap hanya ke domain Vercel milikmu sendiri.
