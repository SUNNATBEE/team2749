# ❌ OYBEK — Error Pages (Xato sahifalari / Страницы ошибок)

## O'zbekcha

### Sizning vazifangiz:
Siz **Xato sahifalarini** ishlaysiz.

### Sizga berilgan fayl:
- `404.html`

### ⚠️ Faqat `404.html` faylida ishlang! Boshqa fayllarga TEGMANG!

### GitHub qoidalari:
```bash
# 1. Clone
git clone [repo-url]
cd komanda2749

# 2. Branch ochish
git checkout -b oybek-error-pages

# 3. Commit va push
git add 404.html
git commit -m "feat: 404 va error sahifalari tayyor"
git push origin oybek-error-pages

# 4. Pull Request oching
```

### Nima qilish kerak (404.html):

#### Umumiy dizayn (screenshotga qarang):
- [ ] To'liq qora xona foni (dark room effect)
- [ ] O'rtada TV ekrani (oq-kulrang ramka)
- [ ] TV ekranda: StarCinema mini logosi + xato kodi + matn
- [ ] Pastda TV stendi (stand/neck)
- [ ] TV pastida harakat tugmasi

#### 3 xil holat:

**Holat 1 — 404 (Sahifa topilmadi):**
- TV ekranida: Katta **"404"** + *"Страница не найдена"*
- Pastda: `"Вернуться на главную"` → `index.html`

**Holat 2 — Internet yo'q (No Internet):**
- TV ekranida: Katta **"Ууупс"** + *"Нет интернет подключения. Пожалуйста, проверьте своё интернет подключение."*
- Pastda: `"Перезагрузить страницу"` → `window.location.reload()`

**Holat 3 — 500 (Server xatosi):**
- TV ekranida: Katta **"500"** + *"Возникла внутренняя ошибка. Мы уже работаем над его исправлением."*
- Pastda: `"Вернуться на главную"` → `index.html`

#### CSS Animatsiyalar (MUHIM!):
- [ ] TV ekrani "мигание" effekti (yonib-o'chib turish)
- [ ] Xato matni asta-sekin paydo bo'lishi (fade-in)
- [ ] TV "qovurish" tovushi yoki analog televizor effekti (ixtiyoriy)

#### Qo'shimcha:
- [ ] StarCinema logosi yuqori chap tomonda
- [ ] Logo bosilganda → `index.html`

### Knopkalar va o'tishlar:

| Knopka | Nima qiladi |
|--------|-------------|
| `"Вернуться на главную"` | `index.html` |
| `"Перезагрузить страницу"` | `window.location.reload()` |
| StarCinema logosi | `index.html` |

### JavaScript:
```javascript
// OYBEK: Xato holatini URL parametridan aniqlash
// Masalan: 404.html?type=no-internet
const urlParams = new URLSearchParams(window.location.search);
const errorType = urlParams.get('type') || '404';

// Xato holatlarini aniqlash
const errors = {
    '404': {
        code: '404',
        message: 'Страница не найдена',
        button: 'Вернуться на главную',
        action: () => window.location.href = 'index.html'
    },
    'no-internet': {
        code: 'Ууупс',
        message: 'Нет интернет подключения. Пожалуйста, проверьте своё интернет подключение.',
        button: 'Перезагрузить страницу',
        action: () => window.location.reload()
    },
    '500': {
        code: '500',
        message: 'Возникла внутренняя ошибка. Мы уже работаем над его исправлением.',
        button: 'Вернуться на главную',
        action: () => window.location.href = 'index.html'
    }
};

// TV ekranda ko'rsatish
const error = errors[errorType] || errors['404'];
document.getElementById('errorCode').textContent = error.code;
document.getElementById('errorMessage').textContent = error.message;

// CSS Animatsiya — TV mигание
// OYBEK: Bu CSS @keyframes animatsiyani qo'shing!
/*
@keyframes tvFlicker {
    0%, 100% { opacity: 1; }
    92% { opacity: 1; }
    93% { opacity: 0.8; }
    94% { opacity: 1; }
    96% { opacity: 0.6; }
    97% { opacity: 1; }
}
.tv-screen {
    animation: tvFlicker 5s infinite;
}
*/
```

---

## Русский

### Ваша задача:
Вы делаете **страницы ошибок**.

### Файл: `404.html`

### ⚠️ Работайте только в своём файле!

### GitHub:
```bash
git checkout -b oybek-error-pages
git add 404.html
git commit -m "feat: страницы ошибок готовы"
git push origin oybek-error-pages
```

### Что нужно сделать:

#### Дизайн:
- [ ] Тёмная комната на фоне
- [ ] TV-экран по центру с кодом ошибки
- [ ] Подставка для TV
- [ ] Кнопка действия

#### 3 состояния:
1. **404** — "Страница не найдена" → "Вернуться на главную"
2. **Интернет** — "Ууупс" → "Перезагрузить страницу"
3. **500** — "Возникла внутренняя ошибка" → "Вернуться на главную"

#### CSS Анимации:
- [ ] Мигание экрана TV
- [ ] Fade-in текста ошибки

### Кнопки и переходы:

| Кнопка | Действие |
|--------|----------|
| "Вернуться на главную" | `index.html` |
| "Перезагрузить страницу" | `window.location.reload()` |
| Логотип | `index.html` |
