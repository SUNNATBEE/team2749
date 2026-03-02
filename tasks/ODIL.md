# ⚙️ ODIL — Settings (Sozlamalar / Настройки)

## O'zbekcha

### Sizning vazifangiz:
Siz **Sozlamalar sahifasini** ishlaysiz.

### Sizga berilgan fayl:
- `settings.html`

### ⚠️ Faqat `settings.html` faylida ishlang! Boshqa fayllarga TEGMANG!

### GitHub qoidalari:
```bash
# 1. Clone
git clone [repo-url]
cd komanda2749

# 2. Branch ochish
git checkout -b odil-settings

# 3. Commit va push
git add settings.html
git commit -m "feat: settings sahifasi tayyor"
git push origin odil-settings

# 4. Pull Request oching
```

### Nima qilish kerak (settings.html):

#### TAB 1 — "Подписка":
- [ ] Obuna tafsilotlari kartasi:
  - Reja nomi, Tafsilotlar, Narxi, Keyingi to'lov sanasi
  - `"Сменить тариф"` (qizil tugma) → **Modal oyna** ochiladi (tariflar ro'yxati)
  - `"Отменить подписку"` → Tasdiqlash oynasi (confirm dialog)
- [ ] To'lovlar tarixi jadval:
  - Ustunlar: №, Тип услуги, Дата оплаты, Сумма, Платёжная система, Статус, Чек (PDF)
  - Holat badge: "Активный" (yashil), "Истёк" (ko'k), "Не оплачен" (qizil)
  - "Скачать" (PDF) tugmasi
  - Paginatsiya: 1, 2, 3 ... 8, →

#### TAB 2 — "Устройства":
- [ ] Qurilmalar ro'yxati:
  - iPhone 12 Pro, MacBook Air, Smart TV
  - Har birida: Oxirgi faollik vaqti, IP manzil
  - `"Завершить сеанс"` (qizil chegara) → qurilmani ro'yxatdan olib tashlaydi

#### Modal Oyna — Tariflar:
- [ ] "Сменить тариф" bosilganda modal ochiladi
- [ ] 3-4 ta tarif variant:
  - "Only Movies" — 49 990 UZS / oy
  - "Full Access" — 89 990 UZS / oy
  - "Premium" — 129 990 UZS / oy
- [ ] Tanlangan tarif highlight (qizil border)
- [ ] "Выбрать" tugmasi → Modal yopiladi, yangi tarif saqlanadi

### Knopkalar va o'tishlar:

| Knopka | Nima qiladi |
|--------|-------------|
| "Подписка" tab | Obuna ma'lumotlari ko'rinadi |
| "Устройства" tab | Qurilmalar ko'rinadi |
| "Сменить тариф" | Modal oyna ochiladi |
| "Отменить подписку" | `confirm()` dialog |
| "Скачать" (чек) | PDF yuklanadi |
| "Завершить сеанс" | Qurilma o'chiriladi |
| Avatar (header) | `profile.html` |
| Logo (header) | `index.html` |

### JavaScript:
```javascript
// ODIL: Tab o'zgartirish (kod allaqachon bor, to'ldiring!)
function switchTab(tab, btn) {
    document.getElementById('subscriptionTab').classList.add('hidden');
    document.getElementById('devicesTab').classList.add('hidden');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tab + 'Tab').classList.remove('hidden');
    btn.classList.add('active');
}

// ODIL: Tarif modal oynasi yarating!
function openChangePlan() {
    // Bu yerga modal HTML ni dinamik yarating va ko'rsating
    // Ruscha: Здесь динамически создайте и покажите modal HTML
}
```

---

## Русский

### Ваша задача:
Вы делаете **страницу настроек**.

### Файл: `settings.html`

### ⚠️ Работайте только в своём файле!

### GitHub:
```bash
git checkout -b odil-settings
git add settings.html
git commit -m "feat: страница настроек готова"
git push origin odil-settings
```

### Что нужно сделать:

#### Вкладка "Подписка":
- [ ] Карточка с деталями подписки
- [ ] Кнопка `"Сменить тариф"` → открывает **modal** с тарифами
- [ ] Кнопка `"Отменить подписку"` → диалог подтверждения
- [ ] Таблица истории платежей со статусами
- [ ] Пагинация

#### Вкладка "Устройства":
- [ ] Список устройств (iPhone, MacBook, Smart TV)
- [ ] Кнопка `"Завершить сеанс"` → удаляет устройство из списка

#### Modal тарифов:
- [ ] 3-4 варианта тарифа с ценами
- [ ] Выбранный тариф подсвечивается
- [ ] Кнопка подтверждения

### Кнопки и переходы:

| Кнопка | Действие |
|--------|----------|
| Вкладки | Переключают контент |
| "Сменить тариф" | Открывает modal |
| "Отменить подписку" | Диалог confirm |
| "Завершить сеанс" | Удаляет устройство |
| Аватар | `profile.html` |
| Логотип | `index.html` |
