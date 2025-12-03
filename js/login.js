const navbarMenu = document.querySelector(".navbar .links");
const hamburgerBtn = document.querySelector(".hamburger-btn");
const hideMenuBtn = navbarMenu.querySelector(".close-btn");
const showPopupBtn = document.querySelector(".login-btn");
const formPopup = document.querySelector(".form-popup");
const hidePopupBtn = formPopup.querySelector(".close-btn");
const signupLoginLink = formPopup.querySelectorAll(".bottom-link a");
// Show mobile menu
hamburgerBtn.addEventListener("click", () => {
    navbarMenu.classList.toggle("show-menu");
});
// Hide mobile menu
hideMenuBtn.addEventListener("click", () =>  hamburgerBtn.click());
// Show login popup
showPopupBtn.addEventListener("click", () => {
    document.body.classList.toggle("show-popup");
});
// Hide login popup
hidePopupBtn.addEventListener("click", () => showPopupBtn.click());
// Show or hide signup form
signupLoginLink.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        formPopup.classList[link.id === 'signup-link' ? 'add' : 'remove']("show-signup");
    });
});

const loginForm = formPopup.querySelector('.form-box.login form');
if (loginForm) {
    const inputs = loginForm.querySelectorAll('input');
    const emailInput = inputs[0];
    const passwordInput = inputs[1];

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        const validEmail = 'seakhay';
        const validPassword = '123';

        const storedUser = JSON.parse(localStorage.getItem('drivin_user') || 'null');
        const isStoredValid = storedUser && storedUser.email === email && storedUser.password === password;

        if ((email === validEmail && password === validPassword) || isStoredValid) {
            document.body.classList.remove('show-popup');
            setTimeout(() => { window.location.href = 'index.html'; }, 150);
        } else {
            let err = loginForm.querySelector('.error-msg');
            if (!err) {
                err = document.createElement('p');
                err.className = 'error-msg';
                err.style.color = 'crimson';
                err.style.marginTop = '8px';
                const submitBtn = loginForm.querySelector('button[type="submit"]') || loginForm.querySelector('button');
                submitBtn.parentNode.insertBefore(err, submitBtn);
            }
            err.textContent = 'Invalid email or password.';
        }
    });
}
