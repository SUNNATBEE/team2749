# 🏠 HOJIAKBAR & QOBIL — Home (Bosh sahifa / Главная страница)

## O'zbekcha

### Sizning vazifangiz:
Siz **Bosh sahifani (Home)** ishlaysizlar.

### Sizga berilgan fayl:
| Fayl | Nima? |
|------|-------|
| `index.html` | Bosh sahifa (Home) |

### ⚠️ Faqat `index.html` faylida ishlang! Boshqa fayllaiga TEGMANG!

### GitHub qoidalari:
```bash
# 1. Reponi clone qiling
git clone [repo-url]
cd komanda2749

# 2. O'z branchinzni oching (BIRINCHI QADAM!)
git checkout -b hojiakbar-qobil-home

# 3. Commit va push
git add index.html
git commit -m "feat: home sahifasi tayyor"
git push origin hojiakbar-qobil-home

# 4. GitHub'da Pull Request oching
```

### Nima qilish kerak (index.html):

#### 1. Hero Section (Katta banner):
- [ ] To'liq kenglikda katta film poster rasmi (background)
- [ ] Chapda: Film reytingi badge, Nomi, Yili, Kategoriyasi, Tavsifi
- [ ] `"Смотреть сейчас"` (qizil tugma) → `player.html`
- [ ] `"+ В избранное"` tugmasi
- [ ] Pastda dots navigation (slider uchun)

#### 2. Telekanalar qatori:
- [ ] Gorizontal scrollable qator
- [ ] Har bir kanal kartochkasi: Rangli logo + nomi
- [ ] Kanal bosilganda → `tv-channels.html`

#### 3. "Новинки" bo'limi:
- [ ] 2 ustunli sarlavha: "Новинки" + "Продолжить просмотр →" (library.html)
- [ ] 6 ta film kartochkasi (2:3 aspect ratio)
- [ ] Kartochkada: HD badge, Film nomi, Reyting
- [ ] Film kartochkasi bosilganda → `player.html`

#### 4. "Продолжить просмотр" bo'limi:
- [ ] Progress bar bilan film kartochkalari
- [ ] Qancha ko'rilganini ko'rsatish (masalan: 45%)

#### 5. Ko'proq film bo'limlari:
- [ ] "Новинки Узбекистана", "Сериалы", "Фильмы" kabi bo'limlar
- [ ] Har biri gorizontal scrollable

### Knopkalar va o'tishlar:

| Knopka/Link | Qaysi sahifa |
|-------------|--------------|
| Logo | `index.html` (bosh sahifa) |
| "TV каналы" (nav) | `tv-channels.html` |
| "Фильмы" (nav) | `library.html` |
| "Reels" (nav) | `reels.html` |
| "Войти" (nav) | `login.html` |
| "Смотреть сейчас" (hero) | `player.html` |
| Kanal kartochkasi | `tv-channels.html` |
| Film kartochkasi | `player.html` |
| "Продолжить просмотр →" | `library.html` |

### JavaScript vazifalar:
```javascript
// HOJIAKBAR: Hero slider (avtomatik o'zgarib turuvchi banner)
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');

function nextSlide() {
    slides[currentSlide].classList.add('hidden');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.remove('hidden');
}

// Har 5 sekundda o'zgarsin
setInterval(nextSlide, 5000);
```

---

## Русский

### Ваша задача:
Вы делаете **Главную страницу (Home)**.

### Ваш файл:
- `index.html`

### ⚠️ Работайте только в `index.html`! Не трогайте другие файлы!

### GitHub:
```bash
git checkout -b hojiakbar-qobil-home
git add index.html
git commit -m "feat: главная страница готова"
git push origin hojiakbar-qobil-home
```

### Что нужно сделать:

#### 1. Hero Section (Большой баннер):
- [ ] Большой постер фильма на весь экран
- [ ] Слева: рейтинг, название, год, категория, описание
- [ ] `"Смотреть сейчас"` → `player.html`
- [ ] `"+ В избранное"` кнопка
- [ ] Навигационные точки снизу (слайдер)

#### 2. Строка телеканалов:
- [ ] Горизонтальный скролл
- [ ] Карточки каналов с логотипом
- [ ] Клик → `tv-channels.html`

#### 3. Раздел "Новинки":
- [ ] Сетка карточек фильмов (6 штук)
- [ ] Клик по карточке → `player.html`
- [ ] "Продолжить просмотр →" → `library.html`

### Кнопки и переходы:

| Кнопка | Страница |
|--------|---------|
| "Смотреть сейчас" | `player.html` |
| "Войти" | `login.html` |
| Карточка канала | `tv-channels.html` |
| Карточка фильма | `player.html` |
| "Фильмы" (nav) | `library.html` |
| "Reels" (nav) | `reels.html` |
