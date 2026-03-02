// StarCinema — Umumiy JavaScript fayl
// O'zbekcha: Bu fayl barcha sahifalarda ishlaydi
// Ruscha: Этот файл работает на всех страницах

// O'zbekcha: Mobil menyu ochish/yopish
// Ruscha: Открытие/закрытие мобильного меню
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// O'zbekcha: Sahifani yuklashda animatsiya
// Ruscha: Анимация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    setTimeout(() => { document.body.style.opacity = '1'; }, 50);
});
