const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');
const cardsRestaurants = document.querySelector('.cards-restaurants');

const restaurants = [
    {
        name: 'Піца плюс',
        time: '50 хвилин',
        rating: 4.5,
        price: 'від 200 ₴',
        category: 'Піца',
        image: 'img/pizza-plus/preview.jpg'
    },
    {
        name: 'Танукі',
        time: '60 хвилин',
        rating: 4.5,
        price: 'від 1 200 ₴',
        category: 'Суші, роли',
        image: 'img/tanuki/preview.jpg'
    },
    {
        name: 'FoodBand',
        time: '40 хвилин',
        rating: 4.5,
        price: 'від 150 ₴',
        category: 'Піца',
        image: 'img/food-band/preview.jpg'
    },
    {
        name: 'Ikigai',
        time: '55 хвилин',
        rating: 4.5,
        price: 'від 250 ₴',
        category: 'Піца',
        image: 'img/palki-skalki/preview.jpg'
    },
    {
        name: 'Пузата хата',
        time: '75 хвилин',
        rating: 4.5,
        price: 'від 300 ₴',
        category: 'Українські страви',
        image: 'img/gusi-lebedi/preview.jpg'
    },
    {
        name: 'PizzaBurger',
        time: '45 хвилин',
        rating: 4.5,
        price: 'від 700 ₴',
        category: 'Піца',
        image: 'img/pizza-burger/preview.jpg'
    }
];

let login = localStorage.getItem('deliveryLogin');

function toggleModalAuth() {
    modalAuth.classList.toggle('is-open');

    if (modalAuth.classList.contains('is-open')) {
        loginInput.style.borderColor = '';
        passwordInput.style.borderColor = '';
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeOnOverlay(event) {
    if (event.target === modalAuth) {
        toggleModalAuth();
    }
}

function authorized() {
    function logOut() {
        login = null;
        localStorage.removeItem('deliveryLogin');

        buttonAuth.style.display = '';
        userName.style.display = '';
        buttonOut.style.display = '';
        userName.textContent = '';
        logInForm.reset();

        buttonOut.removeEventListener('click', logOut);
        checkAuth();
    }

    userName.textContent = login;

    buttonAuth.style.display = 'none';
    userName.style.display = 'inline';
    buttonOut.style.display = 'flex';

    buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
    function logIn(event) {
        event.preventDefault();

        let isValid = true;

        if (!loginInput.value.trim()) {
            loginInput.style.borderColor = 'red';
            isValid = false;
        }

        if (!passwordInput.value.trim()) {
            passwordInput.style.borderColor = 'red';
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        login = loginInput.value.trim();
        localStorage.setItem('deliveryLogin', login);

        toggleModalAuth();
        buttonAuth.removeEventListener('click', toggleModalAuth);
        closeAuth.removeEventListener('click', toggleModalAuth);
        modalAuth.removeEventListener('click', closeOnOverlay);
        logInForm.removeEventListener('submit', logIn);
        logInForm.reset();

        checkAuth();
    }

    buttonAuth.addEventListener('click', toggleModalAuth);
    closeAuth.addEventListener('click', toggleModalAuth);
    modalAuth.addEventListener('click', closeOnOverlay);
    logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
    if (login) {
        authorized();
    } else {
        notAuthorized();
    }
}

function createCardRestaurant(restaurant) {
    const card = `
        <a href="restaurant.html" class="card card-restaurant">
            <img src="${restaurant.image}" alt="image" class="card-image" />
            <div class="card-text">
                <div class="card-heading">
                    <h3 class="card-title">${restaurant.name}</h3>
                    <span class="card-tag tag">${restaurant.time}</span>
                </div>
                <div class="card-info">
                    <div class="rating">${restaurant.rating}</div>
                    <div class="price">${restaurant.price}</div>
                    <div class="category">${restaurant.category}</div>
                </div>
            </div>
        </a>
    `;

    cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

function openRestaurant(event) {
    const card = event.target.closest('.card-restaurant');

    if (card && !login) {
        event.preventDefault();
        toggleModalAuth();
    }
}

new Swiper('.container-promo', {
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    }
});

restaurants.forEach(createCardRestaurant);

cardsRestaurants.addEventListener('click', openRestaurant);

loginInput.addEventListener('input', () => {
    loginInput.style.borderColor = '';
});

passwordInput.addEventListener('input', () => {
    passwordInput.style.borderColor = '';
});

checkAuth();
