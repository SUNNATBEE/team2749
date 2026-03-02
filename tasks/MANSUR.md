# 🎬 MANSUR — Reels & Player (Reels va Video Player)

## O'zbekcha

### Sizning vazifangiz:
Siz **Reels va Video Player** sahifalarini ishlaysiz.

### Sizga berilgan fayllar:
| Fayl | Nima? |
|------|-------|
| `reels.html` | Qisqa videolar sahifasi |
| `player.html` | Video ko'rish sahifasi |

### ⚠️ Faqat `reels.html` va `player.html` fayllarida ishlang! Boshqa fayllarga TEGMANG!

### GitHub qoidalari:
```bash
# 1. Clone
git clone [repo-url]
cd komanda2749

# 2. Branch ochish
git checkout -b mansur-reels-player

# 3. Commit va push
git add reels.html player.html
git commit -m "feat: reels va player sahifalari tayyor"
git push origin mansur-reels-player

# 4. Pull Request oching
```

### Nima qilish kerak:

#### reels.html:
- [ ] TikTok uslubida vertikal scroll (snap-to-scroll)
- [ ] Har bir reel to'liq ekranda ko'rinadi
- [ ] **Yuqorida** (har bir reelda):
  - `▶/▐▐` (play/pause)
  - `🔇` (ovoz o'chirish/yoqish)
  - `⛶` (fullscreen)
- [ ] **O'ng tomonda**:
  - `^` (oldingi reel) → yuqori reel
  - `v` (keyingi reel) → quyi reel
- [ ] **Chap pastda**:
  - Avatar + Film nomi + Tavsif
  - `"Смотреть фильм"` tugmasi → `player.html`
- [ ] **O'ng pastda**:
  - ❤️ (like + son) — login bo'lmasa → `login.html`
  - ↗ (ulashish + "Поделиться") → ulashish paneli
- [ ] Klaviatura navigatsiyasi: ↑↓ strelkalar

#### player.html:
- [ ] To'liq ekran video player
- [ ] **Tepa chapda**: `×` (yopish) → `window.history.back()`
- [ ] **Tepa o'rtada**: Film nomi + "1 сезон, 2 серия"
- [ ] **Qizil progress bar**: `0:30:31 / 1:32:41`
- [ ] **Pastki boshqaruv paneli**:
  - `▐▐` Pause, `⏭` Keyingi, `↺10` 10s orqaga, `↻10` 10s oldinga, `🔊` Ovoz
  - Vaqt ko'rsatkichi
  - `"Серии"` → seriyalar paneli (modal)
  - `"Аудио и субтитры"` → til tanlash paneli
  - `📺` Cast, `⚙️` Sozlamalar (360p, 720p, 1080p), `⛶` Fullscreen

### Knopkalar va o'tishlar:

| Knopka | Nima qiladi |
|--------|-------------|
| `"Смотреть фильм"` (reels) | `player.html` |
| ❤️ Like (login bo'lmasa) | `login.html` |
| `^` / `v` | Reellar orasida o'tish |
| `×` (player) | Oldingi sahifaga qaytish |
| `"Серии"` | Seriyalar modal oynasi |
| `"Аудио и субтитры"` | Til tanlash paneli |
| `⚙️` Sozlamalar | Sifat tanlash paneli |
| `⛶` Fullscreen | To'liq ekran rejimi |

### JavaScript:
```javascript
// MANSUR: Video player haqiqiy <video> tagi bilan

// reels.html — Scroll kontroli
const reelContainer = document.getElementById('reelsContainer');
let currentReel = 0;

function scrollToReel(direction) {
    const reels = document.querySelectorAll('.reel-item');
    currentReel = Math.max(0, Math.min(reels.length - 1, currentReel + direction));
    reels[currentReel].scrollIntoView({ behavior: 'smooth' });
}

// player.html — Vaqtni formatlash
function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
}

// player.html — Progress bar yangilash
const video = document.querySelector('video');
video.addEventListener('timeupdate', () => {
    const progress = (video.currentTime / video.duration) * 100;
    document.getElementById('progressBar').value = progress;
    document.getElementById('currentTime').textContent = formatTime(video.currentTime);
});
```

---

## Русский

### Ваша задача:
Вы делаете **Reels и Video Player**.

### Файлы: `reels.html`, `player.html`

### ⚠️ Работайте только в своих файлах!

### GitHub:
```bash
git checkout -b mansur-reels-player
git add reels.html player.html
git commit -m "feat: reels и player готовы"
git push origin mansur-reels-player
```

### Что нужно сделать:

#### reels.html:
- [ ] Вертикальный скролл в стиле TikTok (snap)
- [ ] Управление: play/pause, звук, fullscreen
- [ ] Навигация ^ / v между рилсами
- [ ] "Смотреть фильм" → `player.html`
- [ ] Like → `login.html` (если не авторизован)
- [ ] Управление с клавиатуры ↑↓

#### player.html:
- [ ] × → `window.history.back()`
- [ ] Красный прогресс-бар
- [ ] Панель серий (modal)
- [ ] Панель языков (audio/subtitles)
- [ ] Выбор качества (360p, 720p, 1080p)
- [ ] Полноэкранный режим

### Кнопки и переходы:

| Кнопка | Действие |
|--------|----------|
| "Смотреть фильм" | `player.html` |
| Like (не авторизован) | `login.html` |
| × (player) | Предыдущая страница |
| "Серии" | Открывает modal |
| "Аудио и субтитры" | Панель языков |
| ⚙️ | Панель качества |
| ⛶ | Полный экран |
