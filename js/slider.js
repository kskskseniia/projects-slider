// Данные проектов

const projects = [
    {
        title: "Rostov-on-Don, Admiral",
        city: "Rostov-on-Don\nLCD admiral",
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
        image: "images/admiral.png"
    },
    {
        title: "Sochi Thieves",
        city: "Sochi\nThieves",
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
        image: "images/sochi.png"
    },
    {
        title: "Rostov-on-Don Patriotic",
        city: "Rostov-on-Don\nPatriotic",
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
        image: "images/patriotic.png"
    }
];

// Предварительная загрузка изображений (для GitHub Pages)

projects.forEach((project) => {
    const img = new Image();
    img.src = project.image;
});

// Элементы слайдера

const slider = document.querySelector(".slider");

const image = slider.querySelector(".slider__image");
const fields = slider.querySelectorAll("[data-field]");

const links = slider.querySelectorAll(".slider__link");
const dots = slider.querySelectorAll(".slider__dot");

const prevButton = slider.querySelector(".slider__arrow--prev");
const nextButton = slider.querySelector(".slider__arrow--next");

// Индекс текущего слайда

let currentIndex = 0;

// Отображение выбранного слайда

function showSlide(index) {
    currentIndex = index;

    const project = projects[currentIndex];

    image.src = project.image;
    image.alt = project.title;

    fields.forEach((field) => {
        field.textContent = project[field.dataset.field];
    });

    links.forEach((link, i) => {
        const isActive = i === currentIndex;

        link.classList.toggle("slider__link--active", isActive);
        link.setAttribute("aria-current", isActive);
    });

    dots.forEach((dot, i) => {
        const isActive = i === currentIndex;

        dot.classList.toggle("slider__dot--active", isActive);
        dot.setAttribute("aria-current", isActive);
    });
}

// Переключение на следующий слайд

nextButton.addEventListener("click", () => {
    let nextIndex = currentIndex + 1;

    if (nextIndex >= projects.length) {
        nextIndex = 0;
    }

    showSlide(nextIndex);
});

// Переключение на предыдущий слайд

prevButton.addEventListener("click", () => {
    let prevIndex = currentIndex - 1;

    if (prevIndex < 0) {
        prevIndex = projects.length - 1;
    }

    showSlide(prevIndex);
});

// Переключение слайдов по точкам

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
    });
});

// Переключение слайдов по ссылкам

links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        showSlide(index);
    });
});

// Инициализация слайдера

showSlide(currentIndex);

