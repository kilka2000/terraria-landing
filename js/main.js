//Слайдер
let slideIndex = 0;
// Функция для открытия модального окна с изображением
const imagesData = [
    { src: 'image/npc/Driada.png', title: 'Дриада' , background: '#BBD70A' },
    { src: 'image/npc/Gid.png', title: 'Гид', background: '#AE650E' },
    { src: 'image/npc/Golfist.png', title: 'Гольфист', background: '#88957C' },
    { src: 'image/npc/Grib.png', title: 'Трюфель', background: '#9FA2E8' },
    { src: 'image/npc/Injiner.png', title: 'Инжинер', background: '#8CB2BD' },
    { src: 'image/npc/Kiborg.png', title: 'Киборг', background: '#C0C0C0' },
    { src: 'image/npc/Krasitel.png', title: 'Красильщик', background: '#C57EFA' },
    { src: 'image/npc/Mag.png', title: 'Маг', background: '#C57EFA' },
    { src: 'image/npc/Malyr.png', title: 'Маляр', background: '#ED4444' },
    { src: 'image/npc/Mechanik.png', title: 'Механик', background: '#FF940B' },
    { src: 'image/npc/Medsestra.png', title: 'Медсестра', background: '#F41E92' },
    { src: 'image/npc/Nalogosborshik.png', title: 'Налогосборщик', background: '#9F9FB4' },
    { src: 'image/npc/Orujeynik.png', title: 'Оружейник', background: '#5F7597' },
    { src: 'image/npc/Parikmacher.png', title: 'Парикмахер', background: '#701C96' },
    { src: 'image/npc/Pirat.png', title: 'Пират', background: '#A62B2B' },
    { src: 'image/npc/Podryvnik.png', title: 'Подрывник', background: '#09417F' },
    { src: 'image/npc/Porthoy.png', title: 'Портной', background: '#89A5EB' },
    { src: 'image/npc/Princesa.png', title: 'Принцесса', background: '#E6AFB1' },
    { src: 'image/npc/Ribak.png', title: 'Рыбак', background: '#85957F' },
    { src: 'image/npc/Santa.png', title: 'Санта', background: '#4783B4' },
    { src: 'image/npc/Skelet.png', title: 'Скелет', background: '#645E69' },
    { src: 'image/npc/Stikpanker.png', title: 'Стимпанкер', background: '#437776' },
    { src: 'image/npc/Stranik.png', title: 'Странствующий торговец', background: '#C8B3D4' },
    { src: 'image/npc/Torgash.png', title: 'Торговец', background: '#EF845A' },
    { src: 'image/npc/Traktirshik.png', title: 'Трактирщик', background: '#8D9FE9' },
    { src: 'image/npc/Tusowshica.png', title: 'Тусовщица', background: '#F3C5D8' },
    { src: 'image/npc/Znahar.png', title: 'Знахарь', background: '#A4D14F' },
    { src: 'image/npc/Zoologist.png', title: 'Зоолог', background: '#4AFEA6' },
];
function openModal(imgSrc, imgTitle, imgBackground) {
    const modal = document.getElementById('myModal');
    const modalImg = document.getElementById('img01');
    const modalTitle = document.getElementById('modalTitle');

    modal.style.display = 'block';
    modalImg.src = imgSrc;
    modal.style.backgroundColor = imgBackground;
    modalTitle.textContent = imgTitle;
}
// Функция для закрытия модального окна
function closeModal() {
    document.getElementById('myModal').style.display = "none";
}
// Скрипт для прокрутки слайдов вперед и назад
document.getElementById('prevBtn').addEventListener('click', () => {
    document.querySelector('.carousel').scrollBy({
        left: -250,
        behavior: 'smooth'
    });
});
document.getElementById('nextBtn').addEventListener('click', () => {
    document.querySelector('.carousel').scrollBy({
        left: 250,
        behavior: 'smooth'
    });
});


//Лайки
// Обновление отображения счетчика
function updateLikes(likeCountElement, likeCount) {
    likeCountElement.textContent = likeCount;
}
// Функция обновления изображения кнопки лайка
function updateLikeImage(button, liked) {
    const imgElement = button.querySelector('img');
    if (liked) {
        imgElement.src = 'image/chats/likee-active.png'; // Путь к изображению активного лайка
    } else {
        imgElement.src = 'image/chats/likee.png'; // Путь к изначальному изображению лайка
    }
}
document.querySelectorAll('.likeButton').forEach(button => {
    const initialLikes = Math.floor(Math.random() * 10) + 1;
    let likeCount = initialLikes;
    const likeCountElement = button.parentElement.querySelector('.likeCount');
    updateLikes(likeCountElement, likeCount);
    button.addEventListener('click', function() {
        const liked = this.classList.toggle('liked');
        if (liked) {
            likeCount++;
        } else {
            likeCount--;
        }
        updateLikes(likeCountElement, likeCount);
        updateLikeImage(this, liked); // Обновляем изображение кнопки лайка
    });
});



//Прокрутка вниз
document.addEventListener('DOMContentLoaded', function() {
    const scrollButton = document.getElementById('scrollDownButton');
    let allowScroll = true;
    scrollButton.style.display = 'block'; // Показываем кнопку при загрузке страницы
    function scrollToBottom() {
        const scrollTo = document.documentElement.scrollHeight - window.innerHeight;
        if (allowScroll) {
            window.scrollTo({
                top: scrollTo,
                behavior: 'smooth'
            });
        }
    }
    function handleScroll() {
        allowScroll = false;
        setTimeout(function() {
            allowScroll = true;
        }, 100); // Устанавливаем задержку перед включением скролла
        // Проверяем, находится ли страница внизу
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
            scrollButton.classList.add('flip');
            scrollButton.removeEventListener('click', scrollToBottom);
            scrollButton.addEventListener('click', scrollToTop);
        } else {
            scrollButton.classList.remove('flip');
            scrollButton.removeEventListener('click', scrollToTop);
            scrollButton.addEventListener('click', scrollToBottom);
        }
    }
    function scrollToTop() {
        if (allowScroll) {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }

    scrollButton.addEventListener('click', scrollToBottom);
    window.addEventListener('wheel', handleScroll);
    window.addEventListener('click', handleScroll);
});


//Эфект кнопки
document.querySelector('.button').onmousemove = function (e) {
    var x = e.pageX - e.target.offsetLeft;
    var y = e.pageY - e.target.offsetTop;
    e.target.style.setProperty('--x', x + 'px');
    e.target.style.setProperty('--y', y + 'px');
};
document.querySelector('.buttonn').onmousemove = function (e) {
    var x = e.pageX - e.target.offsetLeft;
    var y = e.pageY - e.target.offsetTop;
    e.target.style.setProperty('--x', x + 'px');
    e.target.style.setProperty('--y', y + 'px');
};



//Таймер
// Установка даты окончания
const endDate = new Date('2024-12-31T00:00:00').getTime();
// Обновление таймера каждую секунду
const countdown = setInterval(() => {
    // Получение текущей даты и времени
    const now = new Date().getTime();
    // Разница между текущим временем и временем окончания
    const difference = endDate - now;
    // Расчет времени в днях, часах, минутах и секундах
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    // Отображение времени на веб-странице
    document.getElementById('countdown').innerHTML = `${days} дней, ${hours} часов, ${minutes} минут, ${seconds} секунд`;
    // Остановка таймера, если достигнута дата окончания
    if (difference <= 0) {
        clearInterval(countdown);
        document.getElementById('countdown').innerHTML = 'Время истекло!';
    }
}, 1000);


//При клике по ссылке браузер не обновиться
// Получаем ссылку по классу
const showReviewsLinks = document.querySelectorAll('.showReviews');
// Добавляем обработчик события на клик для каждой найденной ссылки
showReviewsLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        // Предотвращаем стандартное действие браузера по переходу по ссылке
        event.preventDefault();
    });
});


//обратная форма связи
document.addEventListener("DOMContentLoaded", function() {
    // Получаем необходимые элементы из DOM
    const form = document.getElementById("feedbackForm");
    const submitButton = document.getElementById("submitButton");
    const responseMessage = document.getElementById("responseMessage");
    // Функция для валидации всей формы
    const validateForm = () => {
        // Получаем значения полей формы
        const usernameInput = document.getElementById("username");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");

        // Проверяем валидность каждого поля
        const isUsernameValid = /^[a-zA-Zа-яА-Я]{1,12}$/.test(usernameInput.value);
        const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
        const isMessageValid = messageInput.value.trim().length > 0 && messageInput.value.split(/\s+/).length <= 255;

        // Возвращаем результат валидации всей формы
        return isUsernameValid && isEmailValid && isMessageValid;
    };
    // Функция для валидации отдельного поля
    const validateField = (field, errorElement, validationFunction) => {
        field.addEventListener("input", () => {
            const isValid = validationFunction();
            errorElement.textContent = isValid ? "" : "Некорректно введённые данные";
            field.style.color = isValid ? "black" : "red";
            submitButton.disabled = !validateForm(); // Активируем/деактивируем кнопку отправки
        });
    };
    // Устанавливаем валидацию для каждого поля
    validateField(document.getElementById("username"), document.getElementById("usernameError"), () => {
        const usernameInput = document.getElementById("username");
        return /^[a-zA-Zа-яА-Я]{1,12}$/.test(usernameInput.value);
    });
    validateField(document.getElementById("email"), document.getElementById("emailError"), () => {
        const emailInput = document.getElementById("email");
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
    });
    validateField(document.getElementById("message"), document.getElementById("messageError"), () => {
        const messageInput = document.getElementById("message");
        return messageInput.value.trim().length > 0 && messageInput.value.split(/\s+/).length <= 255;
    });
    // Обработчик события клика на кнопке отправки формы
    submitButton.addEventListener("click", () => {
        if (validateForm()) { // Если форма валидна, отправляем данные
            sendData();
        }
    });
    // Функция для отправки данных формы
    const sendData = () => {
        const formData = new FormData(form); // Создаем объект FormData из формы
        fetch("process_form.php", { // Отправляем данные на сервер
            method: "POST",
            body: formData
        })
        .then(response => response.text()) // Получаем ответ от сервера
        .then(data => {
            responseMessage.textContent = data; // Выводим сообщение об успешной отправке
            form.reset(); // Очищаем форму
        })
        .catch(error => {
            responseMessage.textContent = "Ошибка при отправке данных"; // Выводим сообщение об ошибке
        });
    };
});



//ФОРМА ВХОДА ИЛИ РЕГИСТРАЦИИ
document.addEventListener('DOMContentLoaded', () => {
    // Получаем необходимые элементы из DOM
    const userButton = document.getElementById('userButton'); // Кнопка для открытия модального окна
    const overlay = document.getElementById('overlay'); // Подложка для модального окна
    const closeModal = document.getElementById('closeModal'); // Кнопка для закрытия модального окна
    const loginForm = document.getElementById('loginForm'); // Форма в модальном окне
    // Функция для открытия модального окна
    function openModal(event) {
        event.preventDefault(); // Отменяем стандартное поведение ссылки
        overlay.style.display = 'block'; // Показываем подложку
    }
    // Функция для закрытия модального окна
    function closeModalHandler() {
        overlay.style.display = 'none'; // Скрываем подложку
    }
    // Добавляем обработчики событий
    userButton.addEventListener('click', openModal); // Открытие модального окна по клику на кнопку
    closeModal.addEventListener('click', closeModalHandler); // Закрытие модального окна по клику на кнопку "закрыть"
    // Закрытие модального окна при клике на подложку
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) { // Проверяем, был ли клик именно на подложке (не на содержимом модального окна)
            closeModalHandler(); // Закрываем модальное окно
        }
    });
    // Добавляем обработчик отправки формы
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Отменяем стандартное поведение формы (чтобы страница не перезагружалась)
        // Здесь можно добавить код для отправки данных формы, например, с помощью fetch или отправки AJAX запроса
        console.log('Form submitted!'); // Пример вывода в консоль при отправке формы
    });
});



//Переворот
document.addEventListener('DOMContentLoaded', () => {
    // Получаем все элементы с классом 'cards' и сохраняем их в переменной cards
    const cards = document.querySelectorAll('.cards');
    // Для каждой карточки из списка cards добавляем обработчики событий
    cards.forEach(card => {
        // Добавляем обработчик события "mouseenter" (наведение мыши на элемент)
        card.addEventListener('mouseenter', () => {
            card.classList.add('hovered'); // Добавляем класс 'hovered' при наведении мыши
        });
        // Добавляем обработчик события "mouseleave" (убирание мыши с элемента)
        card.addEventListener('mouseleave', () => {
            card.classList.remove('hovered'); // Удаляем класс 'hovered' при уходе мыши
        });
    });
});