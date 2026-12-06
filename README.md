# Portal korporat KODINAR

Portal Bahasa Malaysia untuk Koperasi Serbaguna Dinar Berhad. Empat halaman dijana sebagai HTML statik untuk Cloudflare Workers.

## Pratonton dan terbitan

Gunakan Node.js 22. Contoh pelayan tempatan di bawah menggunakan Python.

```powershell
node scripts/build.mjs --preview
python -m http.server 8788 --bind 127.0.0.1 --directory .preview
```

Pratonton memaparkan kandungan contoh daripada `scripts/examples.mjs`. Isi halaman awam diurus dalam `scripts/content.mjs` dan templat dalam `site/`.

```powershell
node scripts/build.mjs
python -m http.server 8787 --bind 127.0.0.1 --directory public
```

Untuk penerbitan, bina keluaran awam dan jalankan `wrangler deploy`. Tetapkan `KODINAR_SITE_URL` pada URL awam ketika membina untuk metadata kanonik dan imej perkongsian. Workflow GitHub **Deploy ke Cloudflare** berjalan melalui `workflow_dispatch` dan memerlukan rahsia `CLOUDFLARE_API_TOKEN` dan `CLOUDFLARE_ACCOUNT_ID`. Jika URL awam tersedia, tetapkan pemboleh ubah repositori `KODINAR_SITE_URL`.
