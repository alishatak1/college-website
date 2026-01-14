// Smooth scrolling for navbar links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    targetSection.scrollIntoView({
      behavior: 'smooth'
    });
  });
});

const tabs = document.querySelectorAll(".tab");
const eventItems = document.querySelectorAll(".event-items");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        // remove active from all buttons
        tabs.forEach(t => t.classList.remove("active"));

        // hide all event sections
        eventItems.forEach(item => item.classList.remove("active"));

        // activate clicked button
        tab.classList.add("active");

        // show correct section
        const targetId = tab.getAttribute("data-category");
        document.getElementById(targetId).classList.add("active");
    });
});

const form = document.getElementById("admissionForm");
form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    alert("Your application has been submitted successfully. We will contact you soon.");

    form.reset(); // clear form after submission
});

