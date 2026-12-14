// =========================
// CARS DATA
// =========================

const cars = [

    {
        name: "Toyota Camry",
        year: "2024",
        type: "سدان",
        image: "images/toyota-camry.jpg"
    },

    {
        name: "Toyota RAV4",
        year: "2024",
        type: "شاسی‌بلند",
        image: "images/toyota-rav4.jpg"
    },

    {
        name: "Mercedes-Benz C200",
        year: "2023",
        type: "سدان لوکس",
        image: "images/benz-c200.jpg"
    },

    {
        name: "Mercedes-Benz E200",
        year: "2024",
        type: "سدان لوکس",
        image: "images/benz-e200.jpg"
    },

    {
        name: "BMW 320i",
        year: "2024",
        type: "سدان اسپرت",
        image: "images/bmw-320i.jpg"
    },

    {
        name: "BMW 520i",
        year: "2024",
        type: "سدان لوکس",
        image: "images/bmw-520i.jpg"
    },

    {
        name: "Porsche Macan",
        year: "2024",
        type: "شاسی‌بلند لوکس",
        image: "images/porsche-macan.jpg"
    },

    {
        name: "Porsche 718 Cayman",
        year: "2023",
        type: "کوپه اسپرت",
        image: "images/porsche-cayman.jpg"
    },

    {
        name: "Kia K5",
        year: "2024",
        type: "سدان",
        image: "images/kia-k5.jpg"
    },

    {
        name: "Kia Sportage",
        year: "2024",
        type: "شاسی‌بلند",
        image: "images/kia-sportage.jpg"
    },

    {
        name: "Mitsubishi Outlander",
        year: "2024",
        type: "شاسی‌بلند",
        image: "images/mitsubishi-outlander.jpg"
    },

    {
        name: "Mitsubishi Eclipse Cross",
        year: "2024",
        type: "کراس‌اوور",
        image: "images/mitsubishi-eclipse.jpg"
    },

    {
        name: "Genesis G80",
        year: "2024",
        type: "سدان لوکس",
        image: "images/genesis-g80.jpg"
    },

    {
        name: "Genesis GV70",
        year: "2024",
        type: "شاسی‌بلند لوکس",
        image: "images/genesis-gv70.jpg"
    },

    {
        name: "Lexus ES250",
        year: "2024",
        type: "سدان لوکس",
        image: "images/lexus-es250.jpg"
    },

    {
        name: "Lexus NX250",
        year: "2024",
        type: "شاسی‌بلند لوکس",
        image: "images/lexus-nx250.jpg"
    }

];


// =========================
// DISPLAY CARS
// =========================

const carGrid = document.getElementById("carGrid");

carGrid.innerHTML = cars.map(car => `

    <article class="car-card">

        <div class="car-image">

            <img
                src="${car.image}"
                alt="${car.name}"
                loading="lazy"
            >

            <span class="car-brand">
                ${car.name.split(" ")[0].toUpperCase()}
            </span>

        </div>

        <div class="car-info">

            <span class="car-year">
                مدل ${car.year}
                <i></i>
                ${car.type}
            </span>

            <h3 lang="en" dir="ltr">
                ${car.name}
            </h3>

            <div class="car-footer">

                <span>قیمت خودرو</span>

                <a href="#contact">
                    تماس بگیرید ←
                </a>

            </div>

        </div>

    </article>

`).join("");


// =========================
// MOBILE MENU
// =========================

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


menuToggle.addEventListener("click", () => {

    mainNav.classList.toggle("open");

});


mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("open");

    });

});