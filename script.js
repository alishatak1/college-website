// =======================================
// EDVORA COLLEGE WEBSITE
// Modern JavaScript
// =======================================

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// =======================================
// Sticky Navbar Effect
// =======================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#0f172a";
        navbar.style.padding = "14px 8%";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.2)";

    }

    else {

        navbar.style.background = "rgba(15,23,42,.75)";
        navbar.style.padding = "18px 8%";
        navbar.style.boxShadow = "none";

    }

});


// =======================================
// Admission Form
// =======================================

const form = document.getElementById("admissionForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const button = form.querySelector("button");

        button.innerText = "Submitting...";

        setTimeout(() => {

            const toast=document.createElement("div");

toast.innerHTML="🎉 Application Submitted Successfully!";

toast.style.position="fixed";

toast.style.top="30px";

toast.style.right="30px";

toast.style.background="#2563eb";

toast.style.color="white";

toast.style.padding="18px 25px";

toast.style.borderRadius="10px";

toast.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";

toast.style.zIndex="9999";

toast.style.fontWeight="600";

document.body.appendChild(toast);

setTimeout(()=>{

toast.remove();

},3000);

            form.reset();

            button.innerText = "Submit Application";

        }, 1200);

    });

}


// =======================================
// Scroll Reveal Animation
// =======================================

const revealElements = document.querySelectorAll(

    ".course-card, .event-card, .why-card, .feature, .testimonial-card"

);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(60px)";

    element.style.transition = "all .7s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// =======================================
// Gallery Hover Animation
// =======================================

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.filter = "brightness(110%)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.filter = "brightness(100%)";

    });

});


// =======================================
// Button Ripple Effect
// =======================================

const buttons = document.querySelectorAll(

    ".btn-primary,.btn-secondary,.apply-btn,.course-btn"

);

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0) scale(1)";

    });

});


// =======================================
// Active Navigation Link
// =======================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// =======================================
// Console Message
// =======================================

console.log("🎓 Welcome to Edvora College Website");