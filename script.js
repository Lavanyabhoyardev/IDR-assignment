document.addEventListener('DOMContentLoaded', () => {

    /* --- Preloader --- */
    const preloader = document.querySelector('.preloader');
    const loadProgress = document.querySelector('.loading-progress');
    const sysLogs = document.querySelector('.system-logs');

    let progress = 0;
    const logs = [
        "> BOOT_SEQUENCE_INITIATED",
        "> CONNECTING_TO_MAINFRAME...",
        "> ESTABLISHING_SECURE_LINK",
        "> LOADING_NEURAL_MODELS",
        "> BYPASSING_FIREWALLS",
        "> ACCESS_GRANTED"
    ];

    let logIndex = 0;
    const logInterval = setInterval(() => {
        if (logIndex < logs.length) {
            sysLogs.innerHTML += `<div>${logs[logIndex]}</div>`;
            logIndex++;
        }
    }, 300);

    const int = setInterval(() => {
        progress += Math.floor(Math.random() * 20);
        if (progress >= 100) {
            progress = 100;
            clearInterval(int);
            clearInterval(logInterval);
            loadProgress.style.width = '100%';

            setTimeout(() => {
                document.body.classList.remove('loading');
                triggerGlitchText(); // Start animations after load
            }, 800);
        } else {
            loadProgress.style.width = progress + '%';
        }
    }, 200);


    /* --- Custom Cursor --- */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Slight delay for outline
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 100, fill: "forwards" });
    });

    // Hover effect on links and buttons
    const hoverables = document.querySelectorAll('a, button, .cyber-card, .btn');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });


    /* --- Mobile Navigation --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });


    /* --- Header State & System Time --- */
    const header = document.getElementById('header');
    const sysTimeEl = document.getElementById('sys-time');

    setInterval(() => {
        const d = new Date();
        sysTimeEl.textContent = d.toISOString().split('T')[1].substring(0, 8) + "Z";
    }, 1000);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');

        activeScrollSpy();
    });

    function activeScrollSpy() {
        const sections = document.querySelectorAll('section');
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= (section.offsetTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    }


    /* --- Smooth Scroll Offset --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        if (anchor.getAttribute('href') === '#') return;
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 100;
                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: "smooth"
                });
            }
        });
    });


    /* --- Intersection Observer for Animations --- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));


    /* --- Scramble Text Effect / Tech aesthetics --- */
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

    function scrambleText(element) {
        let iterations = 0;
        const orgText = element.dataset.text || element.innerText;
        if (!element.dataset.text) element.dataset.text = orgText;

        const interval = setInterval(() => {
            element.innerText = orgText.split("").map((letter, index) => {
                if (index < iterations) return orgText[index];
                return letters[Math.floor(Math.random() * 42)];
            }).join("");

            if (iterations >= orgText.length) clearInterval(interval);
            iterations += 1 / 3; // Speed
        }, 30);
    }

    function triggerGlitchText() {
        document.querySelectorAll('.glitch-heading, .glitch-heading-sm').forEach(el => {
            scrambleText(el);
        });

        const sc1 = document.querySelector('.scramble-text');
        if (sc1) {
            sc1.dataset.text = sc1.innerText;
            scrambleText(sc1);
        }
    }

    // Random updating numbers for tech feel
    const randThr = document.getElementById('random-thr');
    if (randThr) {
        setInterval(() => {
            randThr.textContent = (Math.random() * 0.1).toFixed(3);
        }, 2000);
    }

    /* --- Form Submission Mock --- */
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.submit-btn');
            const originalHTML = btn.innerHTML;

            btn.innerHTML = '<span class="btn-text">PROCESSING...</span>';

            setTimeout(() => {
                btn.innerHTML = '<span class="btn-text" style="color:#0f0;">DATA_SENT_OK</span>';
                form.reset();

                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                }, 3000);
            }, 1500);
        });
    }
});
