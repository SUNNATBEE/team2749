# 🎬 StarCinema — Jamoa Loyihasi / Командный Проект

## O'zbekcha | Ўзбекча

### Loyiha haqida
Bu **StarCinema** — video streaming platformasi. Jamoa bo'lib GitHub orqali ishlayapmiz.

---

## ⚠️ MUHIM QOIDALAR — MAIN BRANCHDA KOD YOZMA!

### 1. Reponi clone qilish
```bash
git clone https://github.com/[repo-url]/komanda2749.git
cd komanda2749
```

### 2. O'zingning branchingni ochish (BIRINCHI QADAM!)
Har bir o'quvchi o'z branchini ochishi SHART. `main` branchda to'g'ridan-to'g'ri kod yozish **TAQIQLANGAN!**

```bash
# Branchni ochish va unga o'tish
git checkout -b [ism]-feature

# Misol:
git checkout -b bahodir-auth
git checkout -b hojiakbar-home
git checkout -b azamat-tv
git checkout -b odil-settings
git checkout -b mansur-reels
git checkout -b davron-profile
git checkout -b oybek-404
git checkout -b mirlan-library
```

### 3. Kod yozish va saqlash
```bash
# O'zgarishlarni ko'rish
git status

# Fayllarni qo'shish
git add .

# Commit qilish
git commit -m "feat: login sahifasi tayyor"

# GitHub'ga yuborish
git push origin [o'z-branch-noming]

# Misol:
git push origin bahodir-auth
```

### 4. Pull Request (PR) ochish
GitHub'da o'z branchingdan `main` ga PR oching. O'qituvchi tekshirib merge qiladi.

---

## Русский

### О проекте
Это **StarCinema** — платформа для потокового видео. Работаем командой через GitHub.

---

## ⚠️ ВАЖНЫЕ ПРАВИЛА — НЕ ПИШИ КОД В MAIN ВЕТКЕ!

### 1. Клонировать репозиторий
```bash
git clone https://github.com/[repo-url]/komanda2749.git
cd komanda2749
```

### 2. Создать свою ветку (ПЕРВЫЙ ШАГ!)
Каждый студент ОБЯЗАН создать свою ветку. Писать код напрямую в ветке `main` — **ЗАПРЕЩЕНО!**

```bash
# Создать ветку и переключиться на неё
git checkout -b [имя]-feature

# Примеры:
git checkout -b bahodir-auth
git checkout -b hojiakbar-home
git checkout -b azamat-tv
git checkout -b odil-settings
git checkout -b mansur-reels
git checkout -b davron-profile
git checkout -b oybek-404
git checkout -b mirlan-library
```

### 3. Написать код и сохранить
```bash
# Посмотреть изменения
git status

# Добавить файлы
git add .

# Сделать коммит
git commit -m "feat: страница login готова"

# Отправить на GitHub
git push origin [название-своей-ветки]
```

### 4. Открыть Pull Request (PR)
На GitHub открой PR из своей ветки в `main`. Преподаватель проверит и сделает merge.

---

## 📁 Loyiha fayllari / Файлы проекта

| Fayl | Sahifa | Mas'ul |
|------|--------|--------|
| `index.html` | Bosh sahifa (Home) | Hojiakbar & Qobil |
| `login.html` | Kirish (Login) | Bahodir & Behruz |
| `register.html` | Ro'yxatdan o'tish (Register) | Bahodir & Behruz |
| `forgot-password.html` | Parolni tiklash | Bahodir & Behruz |
| `tv-channels.html` | TV kanallar | Azamat |
| `settings.html` | Sozlamalar (Settings) | Odil |
| `reels.html` | Reels | Mansur |
| `player.html` | Video Player | Mansur |
| `profile.html` | Mening profilim | Davron |
| `404.html` | Xato sahifasi (404) | Oybek |
| `library.html` | Kutubxona (Library) | Mirlan |

---

## 👥 Jamoa vazifalari / Задачи команды

| O'quvchi | Vazifa | MD fayl |
|----------|--------|---------|
| Bahodir & Behruz | Auth (Login, Register, Forgot Password) | `tasks/BAHODIR_BEHRUZ.md` |
| Hojiakbar & Qobil | Home sahifasi | `tasks/HOJIAKBAR_QOBIL.md` |
| Azamat | TV Channels sahifasi | `tasks/AZAMAT.md` |
| Odil | Settings sahifasi | `tasks/ODIL.md` |
| Mansur | Reels & Player sahifasi | `tasks/MANSUR.md` |
| Davron | My Profile sahifasi | `tasks/DAVRON.md` |
| Oybek | 404 Error sahifasi | `tasks/OYBEK.md` |
| Mirlan | Library sahifasi | `tasks/MIRLAN.md` |

---

## 🔧 Foydali Git buyruqlari / Полезные Git команды

```bash
# Joriy branchni ko'rish / Посмотреть текущую ветку
git branch

# Barcha branchlarni ko'rish / Посмотреть все ветки
git branch -a

# Boshqa branchga o'tish / Переключиться на другую ветку
git checkout [branch-nomi]

# main branchdan yangilash / Обновить из main ветки
git pull origin main

# O'zgarishlarni ko'rish / Посмотреть изменения
git diff

# Oxirgi commitni ko'rish / Посмотреть последний коммит
git log --oneline -5
```

---

## 🎨 Texnologiyalar / Технологии
- **HTML5**
- **Tailwind CSS v4** (CDN orqali)
- **DaisyUI v5** (CDN orqali)
- **JavaScript** (Vanilla JS)

## ⚠️ Eslatma / Напоминание
Boshqa o'quvchilarning fayllariga **TEGMANG!**
Не трогайте файлы других студентов!
