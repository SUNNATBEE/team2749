# 📺 AZAMAT — TV Channels (TV Kanallar / Телеканалы)

## O'zbekcha

### Sizning vazifangiz:
Siz **TV Kanallar sahifasini** ishlaysiz.

### Sizga berilgan fayl:
- `tv-channels.html`

### ⚠️ Faqat `tv-channels.html` faylida ishlang! Boshqa fayllarga TEGMANG!

### GitHub qoidalari:
```bash
# 1. Reponi clone qiling
git clone [repo-url]
cd komanda2749

# 2. O'z branchinzni oching
git checkout -b azamat-tv-channels

# 3. Commit va push
git add tv-channels.html
git commit -m "feat: TV channels sahifasi tayyor"
git push origin azamat-tv-channels

# 4. Pull Request oching
```

### Nima qilish kerak (tv-channels.html):

#### 1. Kategoriya filtrlari:
- [ ] Filter tugmalari: Все, Национальные, Спортивные, Детские, Новостные, Музыкальные, Культурные, Развлекательные
- [ ] Bosilganda sahifani qayta yuklamasdan JavaScript bilan filtrlaydi
- [ ] Aktiv tugma qizil rangda ko'rinadi

#### 2. Kanal kartochkalari (Grid):
- [ ] Kamida 20 ta kanal qo'shing
- [ ] Har bir kartochkada: Logo (rangli background + qisqartma), Kanal nomi, "LIVE" badge
- [ ] Kartochka bosilganda → `player.html` (to'g'ridan to'g'ri efir)
- [ ] Hover effekt: biroz kattaroq bo'ladi

#### 3. "Hozir efirda" bo'limi:
- [ ] 3 ta kanalning hozirgi dasturi
- [ ] Har birida: Thumbnail, Kanal logosi, Dastur nomi, Vaqt
- [ ] `"Смотреть"` tugmasi → `player.html`

#### 4. (Ixtiyoriy) Dastur jadvali:
- [ ] Sana tablar: Сегодня, Завтра, + keyingi kunlar
- [ ] Har bir dastur uchun: Vaqt, Nomi
- [ ] Bosilganda o'sha dasturni `player.html` da ochadi

### Knopkalar va o'tishlar:

| Element | Qaysi sahifa |
|---------|--------------|
| Kanal kartochkasi | `player.html` |
| "Смотреть" tugmasi | `player.html` |
| Logo (header) | `index.html` |
| "Главная" (nav) | `index.html` |
| "Фильмы" (nav) | `library.html` |
| "Reels" (nav) | `reels.html` |
| "Войти" (nav) | `login.html` |
| Filter tugmalari | Sahifani qayta yuklamaydi (JS) |

### JavaScript vazifalar:
```javascript
// AZAMAT: Bu mavjud kod. To'liq qiling!
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.dataset.filter;
        const channels = document.querySelectorAll('#channelsGrid a');

        channels.forEach(channel => {
            if (filter === 'all' || channel.dataset.category === filter) {
                channel.style.display = 'flex';
            } else {
                channel.style.display = 'none';
            }
        });
    });
});
```

---

## Русский

### Ваша задача:
Вы делаете **страницу TV каналов**.

### Ваш файл: `tv-channels.html`

### ⚠️ Работайте только в своём файле! Не трогайте другие!

### GitHub:
```bash
git checkout -b azamat-tv-channels
git add tv-channels.html
git commit -m "feat: страница телеканалов готова"
git push origin azamat-tv-channels
```

### Что нужно сделать:

#### 1. Кнопки фильтра:
- [ ] Все, Национальные, Спортивные, Детские, Новостные, Музыкальные, Культурные, Развлекательные
- [ ] Фильтрация без перезагрузки страницы (JavaScript)

#### 2. Карточки каналов:
- [ ] Минимум 20 каналов
- [ ] Логотип + название + "LIVE" badge
- [ ] Клик → `player.html`

#### 3. Раздел "Сейчас в эфире":
- [ ] 3 программы с текущим контентом
- [ ] Кнопка "Смотреть" → `player.html`

### Кнопки и переходы:

| Элемент | Страница |
|---------|----------|
| Карточка канала | `player.html` |
| "Смотреть" | `player.html` |
| "Войти" | `login.html` |
| "Главная" (nav) | `index.html` |
| Фильтры | Без перехода (JS) |
