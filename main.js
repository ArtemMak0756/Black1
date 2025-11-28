document.addEventListener("DOMContentLoaded", () => {
    const agePopup = document.getElementById("agePopup");
    const confirmBtn = document.getElementById("ageConfirm");
    const exitBtn = document.getElementById("ageExit");

    if (!localStorage.getItem("ageConfirmed")) {
        agePopup.style.display = "flex";
    }

    confirmBtn.addEventListener("click", () => {
        localStorage.setItem("ageConfirmed", "true");
        agePopup.style.display = "none";
    });

    exitBtn.addEventListener("click", () => {
        window.location.href = "https://google.com";
    });
});

// --------------------------------

document.addEventListener("DOMContentLoaded", () => {
    const cookiesPopup = document.getElementById("cookiesPopup");
    const acceptBtn = document.getElementById("acceptCookies");

    if (!localStorage.getItem("cookiesAccepted")) {
        cookiesPopup.style.display = "block";
    }

    acceptBtn.addEventListener("click", () => {
        localStorage.setItem("cookiesAccepted", "true");
        cookiesPopup.style.display = "none";
    });
});

// --------------------------------

const contactForm = document.getElementById("contactForm");
const successPopup = document.getElementById("successPopup");
const closeSuccessPopup = document.getElementById("closeSuccessPopup");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    successPopup.style.display = "flex";
    this.reset();

    setTimeout(() => {
        successPopup.style.display = "none";
    }, 3000);
});
closeSuccessPopup.addEventListener("click", function () {
    successPopup.style.display = "none";
});

window.addEventListener("click", function (e) {
    if (e.target === successPopup) {
        successPopup.style.display = "none";
    }
});


