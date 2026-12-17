// SALTEX TECHNOLOGIES JAVASCRIPT

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });
});


// Contact form feedback
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        document.getElementById("formMessage").textContent =
            "Thank you for contacting SALTEX! Our contact service is not yet connected.";

        contactForm.reset();

    });

}


// Dynamic copyright year
const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.innerHTML =
        "© " + new Date().getFullYear() +
        " SALTEX Technologies. All Rights Reserved.";
}
