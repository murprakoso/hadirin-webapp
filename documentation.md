### Urutan implementasi selanjutnya

#### Kita kerjakan secara bertahap supaya mudah debugging:

##### Checklist Pengembangan Sistem Presensi / Absensi

## Tahap 1 — API Dasar
- [x] Spreadsheet
- [x] Sheet Users
- [x] Sheet Attendance
- [x] Apps Script
- [x] Web App
- [ ] Test login API

## Tahap 2 — Next.js API Client
- [ ] `lib/api.ts`
- [ ] Environment variable
- [ ] `login()`
- [ ] Error handling

## Tahap 3 — Login
- [ ] Input username
- [ ] Submit login
- [ ] Validasi username
- [ ] Simpan session user
- [ ] Redirect `/dashboard`

## Tahap 4 — Attendance
- [ ] Cek status hari ini
- [ ] Tombol Absen Masuk
- [ ] Simpan jam masuk
- [ ] Tombol Absen Keluar
- [ ] Simpan jam keluar
- [ ] Cegah absen masuk dua kali
- [ ] Cegah absen keluar sebelum masuk

## Tahap 5 — History
- [ ] Ambil data Attendance
- [ ] Filter tanggal
- [ ] Tampilkan history
- [ ] Hubungkan `InputDate` yang sudah dibuat

## Tahap 6 — Logout
- [ ] Hapus session
- [ ] Redirect `/login`

