### Urutan implementasi selanjutnya

#### Kita kerjakan secara bertahap supaya mudah debugging:

##### Checklist Pengembangan Sistem Presensi / Absensi

## Tahap 1 — API Dasar
- [x] Spreadsheet
- [x] Sheet Users
- [x] Sheet Attendance
- [x] Apps Script
- [x] Web App
- [x] Test login API

## Tahap 2 — Next.js API Client
- [x] `lib/api.ts`
- [x] Environment variable
- [x] `login()`
- [x] Error handling

## Tahap 3 — Login
- [x] Input username
- [x] Submit login
- [x] Validasi username
- [x] Simpan session user
- [x] Redirect `/dashboard`

## Tahap 4 — Attendance
- [x] Cek status hari ini
- [x] Tombol Absen Masuk
- [x] Simpan jam masuk
- [x] Tombol Absen Keluar
- [x] Simpan jam keluar
- [x] Cegah absen masuk dua kali
- [x] Cegah absen keluar sebelum masuk

## Tahap 5 — History
- [ ] Ambil data Attendance
- [ ] Filter tanggal
- [ ] Tampilkan history
- [ ] Hubungkan `InputDate` yang sudah dibuat

## Tahap 6 — Logout
- [x] Hapus session
- [x] Redirect `/login`

