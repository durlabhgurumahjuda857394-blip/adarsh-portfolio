// ===========================
// Typing Animation
// ===========================

const typing = document.querySelector(".typing");

if (typing) {
    const words = [
        "Web Developer",
        "Freelancer",
        "UI Designer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
        const currentWord = words[wordIndex];

        if (!deleting) {
            typing.textContent = currentWord.substring(0, charIndex++);
            if (charIndex > currentWord.length) {
                deleting = true;
                setTimeout(type, 1200);
                return;
            }
        } else {
            typing.textContent = currentWord.substring(0, charIndex--);
            if (charIndex < 0) {
                deleting = false;
                wordIndex++;
                if (wordIndex >= words.length) {
                    wordIndex = 0;
                }
            }
        }

        setTimeout(type, deleting ? 60 : 120);
    }

    type();
}

// ===========================
// Scroll To Top Button
// ===========================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }

    });

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ===========================
// Dark / Light Mode
// ===========================

const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            themeBtn.innerHTML = "☀️";
        } else {
            themeBtn.innerHTML = "🌙";
        }

    });

}