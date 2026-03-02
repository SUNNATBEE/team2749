# 🔐 BAHODIR & BEHRUZ — Auth (Kirish / Авторизация)

## O'zbekcha / Ўзбекча

### Sizning vazifangiz:
Siz **Autentifikatsiya (Auth)** qismini ishlaysizlar.

### Sizga berilgan fayllar:
| Fayl | Nima? |
|------|-------|
| `login.html` | Kirish sahifasi |
| `register.html` | Ro'yxatdan o'tish sahifasi |
| `forgot-password.html` | Parolni tiklash sahifasi |

### ⚠️ MUHIM: Boshqalarning fayllariga TEGMANG!
Faqat quyidagi fayllarda ishlang:
- `login.html`
- `register.html`
- `forgot-password.html`

### GitHub qoidalari:
```bash
# 1. Reponi clone qiling
git clone [repo-url]
cd komanda2749

# 2. O'z branchinzni oching (BIRINCHI QADAM!)
git checkout -b bahodir-behruz-auth

# 3. Kod yozib bo'lgach, commit va push qiling
git add login.html register.html forgot-password.html
git commit -m "feat: auth sahifalari tayyor"
git push origin bahodir-behruz-auth

# 4. GitHub'da Pull Request oching
```

### Nima qilish kerak:

#### login.html:
- [ ] Email/telefon maydoni va parol maydoni
- [ ] Parolni ko'rsatish/yashirish (👁️ ikonkasi)
- [ ] Forma validatsiyasi (bo'sh yubormaslik)
- [ ] `"Войти"` bosilganda → `index.html` ga o'tadi
- [ ] `"Забыли пароль?"` bosilganda → `forgot-password.html` ga o'tadi
- [ ] `"Зарегистрироваться"` bosilganda → `register.html` ga o'tadi
- [ ] Orqa fonda film poster rasmlarini qo'shish

#### register.html (3 qadamli):
- [ ] **Qadam 1**: Ism, Familiya, Tug'ilgan sana, Email, Parol, Tasdiqlash paroli
- [ ] **Qadam 2**: Telefon raqami + "Получить код" tugmasi
- [ ] **Qadam 3**: 4 ta SMS kod kiritish maydoni (auto-focus bilan)
- [ ] "Далее" tugmasi — keyingi qadamga o'tadi
- [ ] Qadam ko'rsatkichi (progress bar) yangilanib boradi
- [ ] Muvaffaqiyatli → `index.html` ga o'tadi

#### forgot-password.html (3 qadamli):
- [ ] **Qadam 1**: Email yoki telefon + "Отправить код"
- [ ] **Qadam 2**: 4 ta SMS kod tasdiqlash
- [ ] **Qadam 3**: Yangi parol + tasdiqlash paroli
- [ ] "Сохранить пароль" → `login.html` ga o'tadi

### JavaScript vazifalar:
```javascript
// login.html — Forma validatsiyasi
// BAHODIR: Shu funksiyani yozing!
function validateLoginForm() {
    const email = document.getElementById('emailInput').value;
    const password = document.getElementById('passwordInput').value;

    if (!email || !password) {
        // Xato xabarini ko'rsating
        return false;
    }
    // Email format tekshiruvi
    if (!email.includes('@')) {
        // Xato: Email noto'g'ri
        return false;
    }
    return true;
}
```

---

## Русский / Русча

### Ваша задача:
Вы делаете раздел **Аутентификации (Auth)**.

### Ваши файлы:
| Файл | Что это? |
|------|----------|
| `login.html` | Страница входа |
| `register.html` | Страница регистрации |
| `forgot-password.html` | Страница восстановления пароля |

### ⚠️ ВАЖНО: НЕ ТРОГАЙТЕ файлы других студентов!
Работайте только в своих файлах.

### Правила GitHub:
```bash
# 1. Клонировать репо
git clone [repo-url]
cd komanda2749

# 2. Создать свою ветку (ПЕРВЫЙ ШАГ!)
git checkout -b bahodir-behruz-auth

# 3. После написания кода — коммит и пуш
git add login.html register.html forgot-password.html
git commit -m "feat: страницы авторизации готовы"
git push origin bahodir-behruz-auth

# 4. На GitHub открой Pull Request
```

### Что нужно сделать:

#### login.html:
- [ ] Поля email/телефон и пароль
- [ ] Показать/скрыть пароль (иконка 👁️)
- [ ] Валидация формы (не отправлять пустую)
- [ ] `"Войти"` → переход на `index.html`
- [ ] `"Забыли пароль?"` → `forgot-password.html`
- [ ] `"Зарегистрироваться"` → `register.html`
- [ ] Добавить постеры фильмов на фоне

#### register.html (3 шага):
- [ ] **Шаг 1**: Имя, Фамилия, Дата рожд., Email, Пароль, Подтвердить
- [ ] **Шаг 2**: Телефон + "Получить код"
- [ ] **Шаг 3**: 4 поля SMS-кода (с автофокусом)
- [ ] При успехе → `index.html`

#### forgot-password.html (3 шага):
- [ ] **Шаг 1**: Email или телефон
- [ ] **Шаг 2**: 4 цифры SMS-кода
- [ ] **Шаг 3**: Новый пароль + подтверждение
- [ ] "Сохранить пароль" → `login.html`

### Кнопки и переходы:

| Кнопка | Страница |
|--------|----------|
| "Войти" (login.html) | `index.html` |
| "Забыли пароль?" | `forgot-password.html` |
| "Зарегистрироваться" | `register.html` |
| "Далее" (шаг 1) | Шаг 2 |
| "Получить код" (шаг 2) | Шаг 3 |
| "Подтвердить" (шаг 3) | `index.html` |
| "Сохранить пароль" (forgot) | `login.html` |
| Логотип | `index.html` |
