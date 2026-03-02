# 👤 DAVRON — My Profile (Mening profilim / Мой профиль)

## O'zbekcha

### Sizning vazifangiz:
Siz **Mening profilim sahifasini** ishlaysiz.

### Sizga berilgan fayl:
- `profile.html`

### ⚠️ Faqat `profile.html` faylida ishlang! Boshqa fayllarga TEGMANG!

### GitHub qoidalari:
```bash
# 1. Clone
git clone [repo-url]
cd komanda2749

# 2. Branch ochish
git checkout -b davron-profile

# 3. Commit va push
git add profile.html
git commit -m "feat: profile sahifasi tayyor"
git push origin davron-profile

# 4. Pull Request oching
```

### Nima qilish kerak (profile.html):

#### 1. Profil Banner:
- [ ] Yuqorida keng qoramtir banner (gradient fon)
- [ ] Banner ustida foydalanuvchi ismi ko'rinadi

#### 2. Avatar va Foydalanuvchi ma'lumotlari:
- [ ] Avatar rasm (aylana forma)
- [ ] Avatar ustida kamera ikonkasi (rasm o'zgartirish tugmasi)
- [ ] Rasm o'zgartirish bosilganda: fayl tanlash oynasi ochiladi
- [ ] Ism va Familiya ko'rsatiladi
- [ ] Email va Obuna turi ko'rsatiladi

#### 3. Forma maydoni (2 ustunli):
- [ ] Familiya + Ism (yonma-yon)
- [ ] Tug'ilgan sana + Email (yonma-yon)
- [ ] Telefon raqami (bir to'liq kenglik)
- [ ] `"Изменить пароль →"` — `forgot-password.html` ga o'tadi
- [ ] Barcha maydonlar dastlab `disabled` (yoqilmagan) holda
- [ ] Tahrir ikonkasi (`✏️`) bilan har bir maydonni alohida yoqish mumkin

#### 4. Tugmalar:
- [ ] `"Изменить"` tugmasi → **barcha** maydonlarni tahrir rejimiga o'tkazadi
- [ ] `"Сохранить изменения"` (qizil) → ma'lumotlarni saqlaydi

#### 5. Muvaffaqiyat xabari:
- [ ] Saqlanganda: Yashil banner yoki toast xabari: "Изменения сохранены!"

### Knopkalar va o'tishlar:

| Knopka | Nima qiladi |
|--------|-------------|
| `"Изменить пароль →"` | `forgot-password.html` sahifasiga o'tadi |
| `"Изменить"` | Barcha maydonlar tahrir rejimiga o'tadi |
| `"Сохранить изменения"` | Ma'lumotlar saqlanadi, xabar ko'rinadi |
| Kamera ikonkasi | Rasm yuklash oynasi ochiladi |
| Logo (header) | `index.html` |
| "Войти" → Avatar | `profile.html` (allaqachon shu yerdasiz) |

### JavaScript:
```javascript
// DAVRON: Maydoni yoqish funksiyasi (kod allaqachon bor!)
function editField(inputId) {
    const input = document.getElementById(inputId);
    input.disabled = false;
    input.classList.add('border-red-600');
    input.focus();
}

// DAVRON: Barcha maydonlarni yoqish
function enableAllEdit() {
    const inputs = document.querySelectorAll('#profileForm input');
    inputs.forEach(input => {
        input.disabled = false;
        input.classList.add('border-red-600');
    });
}

// DAVRON: Avatar rasm yuklash
document.querySelector('.camera-btn')?.addEventListener('click', () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (ev) => {
            document.querySelector('.avatar-img').src = ev.target.result;
        };
        reader.readAsDataURL(file);
    };
    fileInput.click();
});

// DAVRON: Forma saqlash
document.getElementById('profileForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    // Barcha inputlarni disabled qilish
    document.querySelectorAll('#profileForm input').forEach(i => {
        i.disabled = true;
        i.classList.remove('border-red-600');
    });
    // Muvaffaqiyatli xabar ko'rsatish
    showSuccessToast('Изменения сохранены успешно!');
});

function showSuccessToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}
```

---

## Русский

### Ваша задача:
Вы делаете **страницу профиля**.

### Файл: `profile.html`

### ⚠️ Работайте только в своём файле!

### GitHub:
```bash
git checkout -b davron-profile
git add profile.html
git commit -m "feat: страница профиля готова"
git push origin davron-profile
```

### Что нужно сделать:

#### 1. Баннер профиля:
- [ ] Тёмный градиентный баннер вверху

#### 2. Аватар:
- [ ] Круглое фото с иконкой камеры
- [ ] Клик на камеру → выбор файла изображения

#### 3. Форма:
- [ ] 2 колонки: Фамилия + Имя, Дата рожд. + Email
- [ ] Телефон (полная ширина)
- [ ] `"Изменить пароль →"` → `forgot-password.html`
- [ ] Все поля изначально `disabled`
- [ ] Иконка ✏️ делает поле редактируемым

#### 4. Кнопки:
- [ ] `"Изменить"` → все поля становятся редактируемыми
- [ ] `"Сохранить изменения"` → сохраняет, показывает toast

### Кнопки и переходы:

| Кнопка | Действие |
|--------|----------|
| "Изменить пароль →" | `forgot-password.html` |
| "Изменить" | Активирует поля |
| "Сохранить изменения" | Сохраняет данные |
| Камера | Открывает выбор файла |
| Логотип | `index.html` |
