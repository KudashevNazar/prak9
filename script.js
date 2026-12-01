// ===== Притулок «Теплий дім» — інтерактивність сторінки =====

console.log("Скрипт script.js підключено успішно");

// ----- 1. Отримання елементів сторінки (DOM) -----
const themeBtn = document.getElementById("themeBtn");
const favCount = document.getElementById("favCount");
const cardsBox = document.querySelector(".cards");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search");
const foundCount = document.getElementById("foundCount");
const addForm = document.getElementById("addForm");
const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");
const toTop = document.getElementById("toTop");

let favorites = 0;          // кількість обраних тварин
let currentFilter = "all";  // поточний фільтр: all / cat / dog

// ----- 2. Функція показу спливаючого повідомлення -----
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

// ----- 3. Зміна теми сторінки (зміна стилів) -----
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀️" : "🌙";
    console.log("Тему змінено на:", isDark ? "темну" : "світлу");
});

// ----- 4. Фільтрація та пошук тварин -----
function updateCards() {
    const text = searchInput.value.trim().toLowerCase();
    const cards = document.querySelectorAll(".card");
    let visible = 0;

    cards.forEach((card) => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const type = card.dataset.type;
        const matchType = currentFilter === "all" || type === currentFilter;
        const matchName = name.includes(text);

        if (matchType && matchName) {
            card.style.display = "flex";
            visible++;
        } else {
            card.style.display = "none";
        }
    });

    foundCount.textContent = visible;
    console.log(`Фільтр: ${currentFilter}, пошук: "${text}", показано: ${visible}`);
}

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        updateCards();
    });
});

searchInput.addEventListener("input", updateCards);

// ----- 5. Обрані тварини та кнопка «Хочу забрати» -----
// Один обробник на весь контейнер — працює і для нових карток
cardsBox.addEventListener("click", (event) => {
    const likeBtn = event.target.closest(".like-btn");
    const adoptBtn = event.target.closest(".card .btn");

    if (likeBtn) {
        likeBtn.classList.toggle("liked");
        const liked = likeBtn.classList.contains("liked");
        likeBtn.textContent = liked ? "❤" : "♡";
        favorites += liked ? 1 : -1;
        favCount.textContent = favorites;
        console.log("Обраних тварин:", favorites);
    }

    if (adoptBtn) {
        const name = adoptBtn.closest(".card").querySelector("h3").textContent;
        showToast(`🐾 ${name} чекає на вас! Зателефонуйте нам, щоб домовитися про зустріч.`);
    }
});

// ----- 6. Динамічне створення нової картки тварини -----
addForm.addEventListener("submit", (event) => {
    event.preventDefault(); // сторінка не перезавантажується

    const pet = {
        name: document.getElementById("petName").value.trim(),
        type: document.getElementById("petType").value,
        age: document.getElementById("petAge").value.trim(),
        desc: document.getElementById("petDesc").value.trim(),
    };
    console.log("Нова тварина:", pet);

    const card = document.createElement("article");
    card.className = "card card--new";
    card.dataset.type = pet.type;
    card.innerHTML = `
        <button class="like-btn" title="Додати в обрані">♡</button>
        <img src="images/new-${pet.type}.svg" alt="${pet.name}">
        <div class="card__body">
            <div class="card__head">
                <h3></h3>
                <span class="tag tag--${pet.type}">${pet.type === "cat" ? "Кіт" : "Пес"}</span>
            </div>
            <ul class="card__info">
                <li><b>Вік:</b> <span class="age"></span></li>
                <li><b>Статус:</b> нова картка</li>
            </ul>
            <p class="desc"></p>
            <a href="#contacts" class="btn btn--primary btn--small">Хочу забрати</a>
        </div>`;

    // textContent захищає від вставки чужого HTML-коду
    card.querySelector("h3").textContent = pet.name;
    card.querySelector(".age").textContent = pet.age;
    card.querySelector(".desc").textContent = pet.desc;

    cardsBox.appendChild(card);
    addForm.reset();
    updateCards();
    showToast(`✅ Картку «${pet.name}» додано на сайт`);
});

// ----- 7. Копіювання IBAN у буфер обміну -----
copyBtn.addEventListener("click", () => {
    const iban = document.getElementById("iban").textContent;
    navigator.clipboard.writeText(iban)
        .then(() => showToast("📋 IBAN скопійовано"))
        .catch((error) => console.error("Не вдалося скопіювати:", error));
    console.log("IBAN:", iban);
});

// ----- 8. Кнопка «нагору» при прокручуванні -----
window.addEventListener("scroll", () => {
    toTop.classList.toggle("visible", window.scrollY > 600);
});

toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ----- 9. Наведення миші на кроки усиновлення -----
document.querySelectorAll(".step").forEach((step) => {
    step.addEventListener("mouseover", () => step.classList.add("step--active"));
    step.addEventListener("mouseout", () => step.classList.remove("step--active"));
});

console.log("Кількість тварин на сторінці:", document.querySelectorAll(".card").length);

// ----- 10. Мобільне меню-«бургер» -----
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setMenu(open) {
    nav.classList.toggle("open", open);
    burger.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
    console.log("Мобільне меню:", open ? "відкрито" : "закрито");
}

burger.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
});

// після вибору пункту меню воно закривається
nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

// закриття клавішею Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
});

// на широкому екрані меню завжди закрите (скидання стану)
window.addEventListener("resize", () => {
    if (window.innerWidth > 767) setMenu(false);
});
