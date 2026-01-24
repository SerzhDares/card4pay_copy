// Questions Collapse

const questions = document.querySelectorAll('.question');
questions.forEach(question => {
    question.addEventListener('click', el => {
        const element = el.target.closest('.question');
        element.querySelector('.question_answer').classList.toggle('visible');
        element.querySelector('.plus_img').classList.toggle('plus_img-active');
        element.querySelector('.question_answer').classList.toggle('invisible');
    })
})

// Burger-menu

document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".burger-button").addEventListener("click", () => {
        document.querySelector(".header").classList.add("open")
    })
})

document.querySelector(".menu").addEventListener("click", event => {
    event._isClickWithInMenu = true;
});
document.querySelector(".burger-button").addEventListener("click", event => {
    event._isClickWithInMenu = true;
});
document.body.addEventListener("click", event => {
    if (event._isClickWithInMenu) return;
    document.querySelector(".header").classList.remove("open");
});
document.querySelector(".burger_close_button").addEventListener("click", event => {
    if (event._isClickWithInMenu) return;
    document.querySelector(".header").classList.remove("open");
});

document.querySelector(".item-cards").addEventListener('click', () => {
    document.querySelector(".drop-down_menu").classList.toggle("ddm_visible");
})

// Popup 

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".form-button").forEach(button => {
        button.addEventListener("click", () => {
        document.querySelector(".popup_all").classList.add("popup_open")
    })})
})

document.querySelector(".popup_all").addEventListener("click", event => {
    if (!event.target.classList.contains('pw')) {
        document.querySelector(".popup_all").classList.remove("popup_open");
    }
});