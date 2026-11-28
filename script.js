var typed = new Typed(".typing", {
    strings: [
        "AI & ML Student",
        "Python Developer",
        "Web Developer",
        "Future AI Engineer"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});

window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.background = "rgba(15,23,42,0.95)";
        header.style.boxShadow = "0 5px 20px rgba(124,58,237,0.4)";
    } else {
        header.style.background = "rgba(15,23,42,0.85)";
        header.style.boxShadow = "none";
    }
});

const revealElements = document.querySelectorAll(
    ".about-box,.card,.project-card,.contact-info"
);
function reveal() {
    revealElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}
revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "0.8s";
});
window.addEventListener("scroll", reveal);
reveal();

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const topBtn = document.createElement("button");
topBtn.innerHTML = "↑";
topBtn.className = "topBtn";
document.body.appendChild(topBtn);
topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "linear-gradient(135deg, #2563EB, #7C3AED)";
topBtn.style.color = "white";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 8px 20px rgba(124,58,237,0.5)";
topBtn.style.zIndex = "999";
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});
topBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

document.querySelectorAll(".btn,.btn2").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.05)";
    });
    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });
});
