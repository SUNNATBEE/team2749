# 📚 MIRLAN — Library (Filmlar kutubxonasi / Библиотека фильмов)

## O'zbekcha

### Sizning vazifangiz:
Siz **Filmlar kutubxonasi sahifasini** ishlaysiz.

### Sizga berilgan fayl:
- `library.html`

### ⚠️ Faqat `library.html` faylida ishlang! Boshqa fayllarga TEGMANG!

### GitHub qoidalari:
```bash
# 1. Clone
git clone [repo-url]
cd komanda2749

# 2. Branch ochish
git checkout -b mirlan-library

# 3. Commit va push
git add library.html
git commit -m "feat: library sahifasi tayyor"
git push origin mirlan-library

# 4. Pull Request oching
```

### Nima qilish kerak (library.html):

#### 1. Genre/Kategoriya filter chiplari:
- [ ] Все, Драма, Комедия, Боевик, Мелодрама, Триллер, Ужасы, Документальный, Анимация, Фантастика
- [ ] Bosilganda JavaScript bilan sahifani qayta yuklamasdan filtrlaydi
- [ ] Aktiv chip qizil ko'rinadi

#### 2. Yil va Tartiblash filtrlari:
- [ ] `<select>` — Yillar: Все годы, 2025, 2024, 2023, 2022, 2021
- [ ] `<select>` — Tartiblash: По рейтингу, По году, По алфавиту, Новинки
- [ ] Ikkalasi o'zgartirilganda filmlar avtomatik qayta filtrlana

#### 3. Film kartochkalari grid:
- [ ] Kamida **24 ta film** qo'shing (haqiqiy yoki placeholder)
- [ ] Grid: 2 (mobil) → 3 → 4 → 5 → 6 ustun (katta ekran)
- [ ] Har bir kartochka:
  - Poster rasmi (2:3 aspect ratio)
  - `HD` badge (agar HD bo'lsa)
  - ⭐ Reyting (masalan: 8.3)
  - Film nomi
  - Yil va janr
- [ ] **Hover effekti**:
  - Kartochka biroz kattaroq bo'ladi
  - Ustida qorong'u qatlam paydo bo'ladi
  - `▶` (Ko'rish) → `player.html`
  - `❤` (Saqlash) → login bo'lmasa `login.html`

#### 4. "Загрузить ещё" tugmasi:
- [ ] Tugma bosilganda 12 ta yangi film qo'shiladi
- [ ] Agar ko'proq film yo'q bo'lsa: tugma "Все фильмы загружены" deb o'zgaradi
- [ ] Yuklash paytida loading spinner ko'rinadi

#### 5. (Ixtiyoriy) Qidiruv:
- [ ] Header'dagi qidiruv ikonkasi bosilganda qidiruv maydoni ochiladi
- [ ] Yozilayotganda filmlar real vaqtda filtrlana

### Knopkalar va o'tishlar:

| Knopka/Element | Nima qiladi |
|----------------|-------------|
| Film kartochkasi | `player.html` |
| `▶` (hover) | `player.html` |
| `❤` (hover) | `login.html` (agar kirish yo'q) |
| Genre filtrlari | Filmlarni filtrlaydi (JS) |
| Yil filtri | Yil bo'yicha filtrlaydi |
| Tartiblash | Tartiblab ko'rsatadi |
| "Загрузить ещё" | Ko'proq filmlar qo'shiladi |
| Logo | `index.html` |
| "Войти" | `login.html` |

### JavaScript:
```javascript
// MIRLAN: Film ma'lumotlari massivi yarating
const movies = [
    { id: 1, title: 'Ганнибал', year: 2013, genre: 'drama', rating: 8.3, hd: true },
    { id: 2, title: 'Полярный', year: 2019, genre: 'action', rating: 7.9, hd: true },
    { id: 3, title: 'Козёл', year: 2023, genre: 'comedy', rating: 7.2, hd: false },
    // MIRLAN: Ko'proq filmlar qo'shing!
];

let currentPage = 1;
const perPage = 12;

// Filmlarni render qilish
function renderMovies(filteredMovies) {
    const grid = document.getElementById('moviesGrid');
    grid.innerHTML = '';
    filteredMovies.slice(0, currentPage * perPage).forEach(movie => {
        grid.innerHTML += `
            <div class="movie-card" data-genre="${movie.genre}" data-year="${movie.year}">
                <a href="player.html">
                    <div class="aspect-[2/3] bg-gray-800 rounded-lg relative overflow-hidden">
                        ${movie.hd ? '<div class="absolute top-2 left-2 bg-yellow-500 text-black text-[10px] px-1.5 py-0.5 rounded font-bold">HD</div>' : ''}
                        <div class="absolute top-2 right-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">⭐ ${movie.rating}</div>
                        <div class="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                            <button onclick="event.preventDefault();window.location.href='player.html'" class="bg-red-600 rounded-full p-2">▶</button>
                            <button onclick="event.preventDefault();window.location.href='login.html'" class="bg-white/20 rounded-full p-2">❤</button>
                        </div>
                        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black p-2">
                            <p class="text-white text-xs font-medium">${movie.title}</p>
                            <p class="text-gray-400 text-[10px]">${movie.year} · ${movie.genre}</p>
                        </div>
                    </div>
                </a>
            </div>
        `;
    });
}

// Ko'proq yuklash
function loadMore() {
    currentPage++;
    renderMovies(movies);
    if (currentPage * perPage >= movies.length) {
        document.querySelector('.load-more-btn').textContent = 'Все фильмы загружены';
        document.querySelector('.load-more-btn').disabled = true;
    }
}
```

---

## Русский

### Ваша задача:
Вы делаете **страницу библиотеки фильмов**.

### Файл: `library.html`

### ⚠️ Работайте только в своём файле!

### GitHub:
```bash
git checkout -b mirlan-library
git add library.html
git commit -m "feat: страница библиотеки готова"
git push origin mirlan-library
```

### Что нужно сделать:

#### 1. Фильтр по жанрам:
- [ ] Все, Драма, Комедия, Боевик, Мелодрама, Триллер, Ужасы, Документальный...
- [ ] Фильтрация без перезагрузки (JavaScript)

#### 2. Фильтры Год + Сортировка:
- [ ] Выпадающий список лет
- [ ] Сортировка: по рейтингу, году, алфавиту, новинки

#### 3. Сетка карточек:
- [ ] Минимум 24 фильма
- [ ] Hover: кнопки ▶ и ❤
- [ ] ▶ → `player.html`
- [ ] ❤ → `login.html` (если не авторизован)

#### 4. "Загрузить ещё":
- [ ] Добавляет 12 новых фильмов
- [ ] Loading spinner во время загрузки

### Кнопки и переходы:

| Кнопка | Действие |
|--------|----------|
| Карточка фильма | `player.html` |
| ❤ (не авторизован) | `login.html` |
| Фильтры | Фильтруют без перезагрузки |
| "Загрузить ещё" | Добавляет фильмы |
| Логотип | `index.html` |
| "Войти" | `login.html` |
