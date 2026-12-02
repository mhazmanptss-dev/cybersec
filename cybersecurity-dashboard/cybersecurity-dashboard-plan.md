# Cybersecurity Fundamentals Dashboard — Plan

## Overview

Bina sebuah static web dashboard untuk subject **Cybersecurity Fundamentals (Semester 2)**.
Dashboard ini dibina menggunakan **HTML + CSS + Vanilla JavaScript** sahaja — tiada backend,
tiada database. Data quiz dan topik di-hardcode dalam fail JS. Boleh di-host terus di GitHub Pages.

**Skop:** 3 features utama:
1. Topic Progress Tracker
2. Quiz MCQ
3. Resource Library

**Bukan skop (non-goals):**
- Login / Authentication
- Backend / Database
- Simpan progress pelajar secara kekal

---

## Struktur Fail

```
cybersecurity-dashboard/
├── index.html          ← Dashboard utama (single page)
├── css/
│   └── style.css       ← Semua styling
└── js/
    ├── data.js         ← Data hardcode (topik, quiz, resources)
    ├── progress.js     ← Logic Topic Progress Tracker
    ├── quiz.js         ← Logic Quiz MCQ
    └── resources.js    ← Logic Resource Library
```

---

## Sub-Tasks

---

### Sub-Task 1 — Struktur HTML & Styling Asas

- **Status:** `[ ] pending`

**Intent:**
Bina rangka utama dashboard — satu HTML page dengan 3 section (tab atau scroll),
dan CSS yang bersih, responsive, dan bertemakan cybersecurity (gelap/hijau/biru).

**Expected Outcomes:**
- `index.html` wujud dengan layout: header + 3 panel (Progress, Quiz, Resources)
- `style.css` wujud dengan warna tema, font, dan responsive layout
- Navigation tab atau scroll anchor berfungsi

**Todo List:**
- [ ] Cipta `index.html` dengan struktur semantic HTML5
- [ ] Tambah header dengan nama subject dan semester
- [ ] Tambah navigation tabs untuk 3 section
- [ ] Cipta `css/style.css` dengan tema warna gelap (cybersecurity feel)
- [ ] Pastikan layout responsive untuk desktop dan tablet

**Relevant Context:**
- Tiada framework — guna CSS Grid atau Flexbox
- Warna cadangan: background `#0d1117`, accent `#00ff88` atau `#4fc3f7`

---

### Sub-Task 2 — Data Hardcode (`data.js`)

- **Status:** `[ ] pending`

**Intent:**
Cipta satu fail JS terpusat yang menyimpan semua data statik — senarai topik,
soalan quiz, dan senarai resource. Ini memudahkan penyelenggaraan dan pemisahan
antara data dan logic.

**Expected Outcomes:**
- `js/data.js` wujud dengan 3 objek/array: `topics`, `quizData`, `resources`
- Data mencukupi untuk demo: 5–6 topik, 10 soalan quiz, 8–10 resource link

**Todo List:**
- [ ] Cipta array `topics` — nama topik Cybersecurity Fundamentals (cth: CIA Triad, Cryptography, Network Security, Malware, Firewalls, Social Engineering)
- [ ] Cipta array `quizData` — 10 soalan MCQ dengan 4 pilihan dan jawapan betul (hardcode)
- [ ] Cipta array `resources` — nama resource, jenis (PDF/Video/Link), topik berkaitan, dan URL
- [ ] Export semua data sebagai variable global atau module

**Relevant Context:**
- Topik mengikut sukatan Cybersecurity Fundamentals semester 2 yang standard
- Quiz soalan dalam Bahasa Inggeris (teknikal)

---

### Sub-Task 3 — Topic Progress Tracker

- **Status:** `[ ] pending`

**Intent:**
Paparan visual senarai topik dengan checkbox. Pelajar boleh tick topik yang
dah dipelajari. Progress ditunjuk sebagai percentage dan progress bar.
Data tidak disimpan (reset bila refresh — demo purpose).

**Expected Outcomes:**
- Senarai topik dirender dari `data.js`
- Setiap topik ada checkbox yang boleh di-tick
- Progress bar dan percentage dikira & dikemas kini secara real-time

**Todo List:**
- [ ] Cipta `js/progress.js`
- [ ] Render senarai topik dari `topics` array dalam `data.js`
- [ ] Tambah event listener pada checkbox — kira berapa topik di-tick
- [ ] Kemas kini progress bar (HTML `<progress>` atau CSS div) dan teks percentage
- [ ] Sambung ke `index.html` dalam section Progress

**Relevant Context:**
- Tiada localStorage — progress reset bila page di-refresh (intentional)
- Guna DOM manipulation biasa, tiada library

---

### Sub-Task 4 — Quiz MCQ

- **Status:** `[ ] pending`

**Intent:**
Quiz interaktif dengan 10 soalan MCQ. Pelajar jawab satu soalan pada satu masa.
Pada akhir quiz, skor ditunjukkan. Ada butang "Try Again" untuk restart.

**Expected Outcomes:**
- Soalan dipaparkan satu per satu (atau semua sekaligus — pilih satu)
- Pelajar pilih jawapan dan submit
- Skor akhir ditunjuk dengan feedback ringkas (cth: "7/10 — Good!")
- Butang restart berfungsi

**Todo List:**
- [ ] Cipta `js/quiz.js`
- [ ] Render soalan dari `quizData` array dalam `data.js`
- [ ] Handle pilihan jawapan — highlight pilihan yang dipilih
- [ ] Butang "Submit Quiz" — kira skor berdasarkan jawapan betul
- [ ] Paparkan result screen dengan skor dan mesej feedback
- [ ] Butang "Try Again" — reset quiz ke soalan pertama
- [ ] Sambung ke `index.html` dalam section Quiz

**Relevant Context:**
- Paparkan semua soalan sekaligus (scroll) untuk simplicity
- Jawapan betul hardcode dalam `quizData`

---

### Sub-Task 5 — Resource Library

- **Status:** `[ ] pending`

**Intent:**
Senarai resource pembelajaran (PDF, video, link) yang boleh difilter mengikut topik.
Klik resource akan buka link dalam tab baru.

**Expected Outcomes:**
- Semua resource dirender dari `data.js`
- Filter dropdown atau butang mengikut topik berfungsi
- Klik pada resource buka URL dalam tab baru
- Badge jenis resource ditunjuk (PDF / Video / Link)

**Todo List:**
- [ ] Cipta `js/resources.js`
- [ ] Render semua resource sebagai card dari `resources` array
- [ ] Tambah filter buttons mengikut topik (dari `topics` array)
- [ ] Handle click filter — tunjuk resource berkaitan topik sahaja
- [ ] "All" button untuk reset filter
- [ ] Sambung ke `index.html` dalam section Resources

**Relevant Context:**
- URL resource boleh guna placeholder (cth: `#` atau URL contoh) untuk demo
- Badge warna berbeza untuk PDF, Video, dan Link

---

## Pelan Pelaksanaan

Buat sub-task mengikut urutan ini:

```
Sub-Task 1 → Sub-Task 2 → Sub-Task 3 → Sub-Task 4 → Sub-Task 5
```

Sub-Task 1 dan 2 mesti siap dulu sebelum Sub-Task 3, 4, dan 5 (kerana HTML structure
dan data diperlukan oleh semua feature).
