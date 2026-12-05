const nav = document.querySelector('.navigace');
window.addEventListener('scroll', () => {nav.classList.toggle('scrolled', window.scrollY > 50);
})

document.addEventListener("DOMContentLoaded", () => {
    //Vytvoření HTML struktury pro lightbox
    const lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img class="lightbox-img" src="" alt="">
        <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector(".lightbox-img");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    //Vybere všechny obrázky v hlavní části stránky (.body)
    const images = document.querySelectorAll(".body img");

    images.forEach(img => {
        img.classList.add("zoomable-img");
        img.addEventListener("click", () => {
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.alt || "";
            lightbox.classList.add("active");
        });
    });

    //Zavření lightboxu (křížkem, kliknutím na pozadí nebo klávesou Escape)
    const closeLightbox = () => {
        lightbox.classList.remove("active");
    };

    closeBtn.addEventListener("click", closeLightbox);
    
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            hamburger.classList.toggle("active", isOpen);
            hamburger.setAttribute("aria-expanded", String(isOpen));
        });

        // Zavře menu po kliknutí na odkaz
        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                hamburger.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            });
        });
    }
});

const STORAGE_KEY = "preferred-theme";
const savedTheme = localStorage.getItem(STORAGE_KEY);
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;

    const themeIcon = themeToggle.querySelector(".theme-icon");
    const themeLabel = themeToggle.querySelector(".theme-label");

    const applyTheme = (theme) => {
        const isDark = theme === "dark";
        document.body.classList.toggle("dark-mode", isDark);
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Přepnout světlý režim" : "Přepnout tmavý režim"
        );

        if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";
        if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
    };

    const currentSaved = localStorage.getItem(STORAGE_KEY);
    applyTheme(currentSaved === "dark" ? "dark" : "light");

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, nextTheme);
        applyTheme(nextTheme);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (!contactForm || !formStatus) return;

    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = new FormData(contactForm);
        formStatus.textContent = "Odesílám zprávu...";

        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formStatus.textContent = "Díky! Zpráva byla úspěšně odeslána.";
                contactForm.reset();
            } else {
                formStatus.textContent = "Jejda, při odesílání nastala chyba. Zkus to prosím znovu.";
            }
        } catch (error) {
            formStatus.textContent = "Chyba připojení. Zkontroluj internet a zkus to znovu.";
        }
    });
});