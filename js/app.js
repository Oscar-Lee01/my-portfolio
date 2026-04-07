
// LOADER
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});



// ACTIVE NAV LINK
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop - 100;

    if (scrollY >= sectionTop) {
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



// MOBILE MENU WITH NAV LINKS
const menu = document.getElementById("menu");
const navlinks = document.getElementById("navLinks");
const overlay = document.getElementById("overlay");
const links = document.querySelectorAll(".nav-links a");


// Open Menu + animate icon
menu.addEventListener("click", () => {
  navlinks.classList.toggle("show");
  menu.classList.toggle("active");
  overlay.classList.toggle("show");

});

// Close menu when link is clicked
links.forEach(link => {
  link.addEventListener("click", () => {
    navlinks.classList.remove("show");
    menu.classList.remove("active");
    overlay.classList.remove("show");
  });
});

// Close when clicking outside
overlay.addEventListener("click", () => {
  navlinks.classList.remove("show");
  menu.classList.remove("active");
  overlay.classList.remove("show");
});



// SCROLL ANIMATION
const sections = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

sections.forEach(section => {
  observer.observe(section);
});



// MODAL
const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modalImg");

const images = document.querySelectorAll(".project-img");
const closeBtn = document.querySelector(".close-btn");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentImages = [];
let currentIndex = 0;

// Open modal
images.forEach(img => {
  img.addEventListener("click", () => {

    currentImages = img.dataset.images.split(",");
    currentIndex = 0;

    modal.style.display = "flex";
    modalImg.src = currentImages[currentIndex];

  });
});

// Next image
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % currentImages.length;
  modalImg.src = currentImages[currentIndex];
});

// Previous image
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  modalImg.src = currentImages[currentIndex];
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Click outside to close
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
