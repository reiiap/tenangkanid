# Tenangkan.my.id Store — demo

Website statis sederhana dengan HTML, CSS, dan JavaScript. Tidak memerlukan instalasi dependensi.
Katalognya berisi contoh produk perawatan diri dan relaksasi non-obat; seluruh data dan harga bersifat dummy.

## Melihat secara lokal

Cara tercepat: buka `index.html` di browser.

Atau jalankan server lokal dari folder `outputs`:

```powershell
py -m http.server 8000
```

Lalu buka <http://localhost:8000> di browser. Jika perintah `py` tidak tersedia, gunakan `python -m http.server 8000`.

## Mengganti tautan Instagram

Buka `script.js`, lalu ganti nilai `INSTAGRAM_USERNAME` dengan username akun toko tanpa tanda `@`. Tautan DM di halaman akan mengikuti nilai tersebut.

## Memasang logo PNG

Letakkan file logo PNG dengan nama `logo.png` di folder yang sama dengan `index.html` (`outputs/logo.png`). Logo tersebut akan tampil menggantikan ikon bawaan.

## Catatan demo

Katalog serta seluruh harga adalah data contoh. Produk yang dicontohkan bukan obat penenang dan tidak disertai klaim medis. Website ini belum menerima pesanan atau pembayaran dan tidak mengumpulkan data pengunjung.
