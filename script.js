/*=========================================================
      M. Manokar Portfolio
      Premium JavaScript - Part 1
=========================================================*/

/*=====================================
Typing Animation
=====================================*/

const typingElement = document.getElementById("typing");

const words = [
    "Software Developer",
    "Web Developer",
    "Python Learner",
    "Java Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();

/*=====================================
Sticky Navbar
=====================================*/

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

/*=====================================
Back To Top Button
=====================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/*=====================================
Smooth Scroll
=====================================*/

document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(
this.getAttribute("href")
).scrollIntoView({

behavior:"smooth"

});

});

});

/*=====================================
Cursor Glow
=====================================*/

const cursor=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",e=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

/*=====================================
Scroll Reveal
=====================================*/

const reveals=document.querySelectorAll(".reveal");

function reveal(){

reveals.forEach(item=>{

const windowHeight=window.innerHeight;

const revealTop=item.getBoundingClientRect().top;

if(revealTop<windowHeight-100){

item.classList.add("active");

}

});

}

window.addEventListener("scroll",reveal);

reveal();

/*=====================================
Active Navigation
=====================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-link");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/*=====================================
Navbar Hide / Show
=====================================*/

let lastScroll=0;

window.addEventListener("scroll",()=>{

const currentScroll=window.pageYOffset;

if(currentScroll>lastScroll && currentScroll>100){

navbar.style.transform="translateY(-100%)";

}else{

navbar.style.transform="translateY(0)";

}

lastScroll=currentScroll;

});/*=========================================================
      Premium Portfolio
      JavaScript Part 2
=========================================================*/

/*=====================================
Counter Animation
=====================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const speed = 80;

        let current = 0;

        const update = () => {

            const increment = Math.ceil(target / speed);

            current += increment;

            if (current >= target) {

                counter.textContent = target;

                return;

            }

            counter.textContent = current;

            requestAnimationFrame(update);

        };

        update();

        counterObserver.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/*=====================================
Skill Progress Animation
=====================================*/

const progressBars = document.querySelectorAll(".progress-bar");

const progressObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const bar = entry.target;

        bar.style.width = bar.dataset.width + "%";

        progressObserver.unobserve(bar);

    });

}, {
    threshold: 0.4
});

progressBars.forEach(bar => {

    progressObserver.observe(bar);

});

/*=====================================
Contact Form Validation
=====================================*/

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = contactForm.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.borderColor = "red";

                valid = false;

            } else {

                input.style.borderColor = "#00E5FF";

            }

        });

        if (!valid) {

            alert("Please fill in all fields.");

            return;

        }

        alert("✅ Message sent successfully!");

        contactForm.reset();

    });

}

/*=====================================
Button Ripple Effect
=====================================*/

document.querySelectorAll(".btn-main").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";
        ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
        ripple.style.top = (e.clientY - rect.top - size / 2) + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/*=====================================
Parallax Hero Effect
=====================================*/

const hero = document.querySelector(".hero");

window.addEventListener("mousemove", (e) => {

    if (!hero) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    hero.style.backgroundPosition = `${x}px ${y}px`;

});

/*=====================================
Scroll Progress Bar (Optional)
=====================================*/

const progressLine = document.createElement("div");

progressLine.style.position = "fixed";
progressLine.style.top = "0";
progressLine.style.left = "0";
progressLine.style.height = "4px";
progressLine.style.width = "0%";
progressLine.style.zIndex = "99999";
progressLine.style.background =
    "linear-gradient(90deg,#00E5FF,#8A2BE2)";

document.body.appendChild(progressLine);

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / height) * 100;

    progressLine.style.width = progress + "%";

});

/*=====================================
Console Message
=====================================*/

console.log("%cWelcome to M. Manokar's Portfolio",
    "color:#00E5FF;font-size:18px;font-weight:bold;");