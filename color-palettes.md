# Color Palette Options for Kimchisushi Website

## 1. **Current Palette (Black & White Minimalist)**
```css
--bg-primary: #ffffff;
--bg-secondary: #000000;
--text-primary: #000000;
--text-secondary: #b3b3b3;
--border-color: #e0e0e0;
--accent-color: #1db954; /* Green for interactions */
--player-bg: #000000;
```
**Vibe:** Clean, professional, Spotify-inspired

---

## 2. **Dark Mode - Midnight Blue**
```css
--bg-primary: #0a0e27;
--bg-secondary: #1a1f3a;
--text-primary: #e8e9f3;
--text-secondary: #8b92b5;
--border-color: #2d3250;
--accent-color: #7c3aed; /* Purple */
--player-bg: #0f1323;
```
**Vibe:** Deep, mysterious, electronic music aesthetic

---

## 3. **Dark Mode - Carbon**
```css
--bg-primary: #161616;
--bg-secondary: #262626;
--text-primary: #f4f4f4;
--text-secondary: #a8a8a8;
--border-color: #393939;
--accent-color: #0f62fe; /* IBM Blue */
--player-bg: #1c1c1c;
```
**Vibe:** Modern, tech-focused, sleek

---

## 4. **Dark Mode - Kawaii Dark**
```css
--bg-primary: #1a1625;
--bg-secondary: #2d2640;
--text-primary: #f8f0ff;
--text-secondary: #b8a5d6;
--border-color: #453b5c;
--accent-color: #ff6ba7; /* Pink */
--player-bg: #221b2e;
```
**Vibe:** Cute, dreamy, matches kawaii future bass genre

---

## 5. **Dark Mode - Synthwave**
```css
--bg-primary: #0d0221;
--bg-secondary: #1b0638;
--text-primary: #f2e9ff;
--text-secondary: #a594b5;
--border-color: #3d1f5c;
--accent-color: #ff006e; /* Hot pink */
--player-bg: #120429;
```
**Vibe:** Retro, neon, 80s aesthetic

---

## 6. **Light Mode - Cream & Beige**
```css
--bg-primary: #faf8f3;
--bg-secondary: #e8e4da;
--text-primary: #2c2416;
--text-secondary: #7a7265;
--border-color: #d4cec0;
--accent-color: #d97706; /* Amber */
--player-bg: #f1ede4;
```
**Vibe:** Warm, cozy, analog feeling

---

## 7. **Light Mode - Soft Pastel**
```css
--bg-primary: #fef7ff;
--bg-secondary: #f3e8ff;
--text-primary: #2e1f3d;
--text-secondary: #8b7a9a;
--border-color: #e5d4f7;
--accent-color: #a855f7; /* Purple */
--player-bg: #f8f0ff;
```
**Vibe:** Gentle, kawaii, playful

---

## 8. **Light Mode - Sky Blue**
```css
--bg-primary: #f0f9ff;
--bg-secondary: #e0f2fe;
--text-primary: #0c4a6e;
--text-secondary: #64748b;
--border-color: #bae6fd;
--accent-color: #0284c7; /* Sky blue */
--player-bg: #e8f5fd;
```
**Vibe:** Fresh, airy, uplifting

---

## 9. **Light Mode - Mint Green**
```css
--bg-primary: #f0fdf4;
--bg-secondary: #dcfce7;
--text-primary: #14532d;
--text-secondary: #6b7280;
--border-color: #bbf7d0;
--accent-color: #10b981; /* Emerald */
--player-bg: #e5f9ec;
```
**Vibe:** Nature, calm, chill vibes

---

## 10. **Dark Mode - Tokyo Night**
```css
--bg-primary: #1a1b26;
--bg-secondary: #24283b;
--text-primary: #c0caf5;
--text-secondary: #9aa5ce;
--border-color: #3b4261;
--accent-color: #7aa2f7; /* Blue */
--player-bg: #1f2335;
```
**Vibe:** Japanese, anime-inspired, cozy

---

## Cách áp dụng:

### Option A: Thay thế CSS variables (Recommended)
Thêm vào đầu file `styles.css`:
```css
:root {
    --bg-primary: #ffffff;
    --bg-secondary: #000000;
    /* ... các màu khác */
}

body {
    background-color: var(--bg-primary);
    color: var(--text-primary);
}
```

### Option B: Tạo theme switcher (Advanced)
Cho phép user chọn theme, lưu preference vào localStorage.

---

**Recommendation:** Dựa vào genre "kawaii future bass, lo-fi, J-pop", tôi recommend:
- **Dark:** Palette #4 (Kawaii Dark) hoặc #10 (Tokyo Night)
- **Light:** Palette #7 (Soft Pastel) hoặc #9 (Mint Green)
