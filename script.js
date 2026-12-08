
/* =========================================================
   AURELIA NOOR
   ITALIAN FINE JEWELLERY
   Main JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       1. PRELOADER
    ===================================================== */

    const preloader = document.getElementById("preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("hidden");
        }
    }

    // Hide after page resources load, with a fallback
    window.addEventListener("load", hidePreloader);

    setTimeout(hidePreloader, 2500);


    /* =====================================================
       2. MOBILE NAVIGATION
    ===================================================== */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            mainNav.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }

        });

        // Close menu when a navigation link is clicked
        mainNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("active");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                mainNav.classList.remove("active");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        });

    }


    /* =====================================================
       3. SEARCH PANEL
    ===================================================== */

    const searchToggle = document.getElementById("searchToggle");
    const searchPanel = document.getElementById("searchPanel");

    if (searchToggle && searchPanel) {

        searchToggle.addEventListener("click", function () {

            searchPanel.classList.toggle("active");

            if (searchPanel.classList.contains("active")) {

                const searchInput = searchPanel.querySelector("input");

                if (searchInput) {
                    searchInput.focus();
                }

            }

        });

        document.addEventListener("click", function (event) {

            if (
                !searchPanel.contains(event.target) &&
                !searchToggle.contains(event.target)
            ) {

                searchPanel.classList.remove("active");

            }

        });

    }


    /* =====================================================
       4. HERO VIDEO AUTOPLAY
    ===================================================== */

    const heroVideo = document.getElementById("heroVideo");

    if (heroVideo) {

        heroVideo.muted = true;
        heroVideo.defaultMuted = true;
        heroVideo.playsInline = true;

        const playHeroVideo = function () {

            const playPromise = heroVideo.play();

            if (playPromise !== undefined) {

                playPromise.catch(function (error) {

                    console.log("Hero video autoplay:", error.message);

                });

            }

        };

        // Try autoplay when the video is ready
        heroVideo.addEventListener("canplay", playHeroVideo);

        // Try again after page loading
        playHeroVideo();

        // Retry when the user returns to the page
        document.addEventListener("visibilitychange", function () {

            if (!document.hidden && heroVideo.paused) {
                playHeroVideo();
            }

        });

    }


    /* =====================================================
       5. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("active");
        });

    }


    /* =====================================================
       6. BACK TO TOP BUTTON
    ===================================================== */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 500) {

                backToTop.classList.add("visible");

            } else {

                backToTop.classList.remove("visible");

            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       7. HEADER SCROLL EFFECT
    ===================================================== */

    const mainHeader = document.getElementById("mainHeader");

    if (mainHeader) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 80) {

                mainHeader.classList.add("scrolled");

            } else {

                mainHeader.classList.remove("scrolled");

            }

        });

    }


    /* =====================================================
       8. ACTIVE NAVIGATION LINK
    ===================================================== */

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navigationLinks = document.querySelectorAll(
        ".main-nav a[href^='#']"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        const sectionId = entry.target.getAttribute("id");

                        navigationLinks.forEach(function (link) {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") === "#" + sectionId
                            ) {

                                link.classList.add("active");

                            }

                        });

                    }

                });

            },
            {
                threshold: 0.25,
                rootMargin: "-15% 0px -55% 0px"
            }
        );

        sections.forEach(function (section) {

            sectionObserver.observe(section);

        });

    }


    /* =====================================================
       9. WISHLIST FUNCTIONALITY
    ===================================================== */

    const wishlistButtons = document.querySelectorAll(
        ".wishlist-button"
    );

    function getWishlist() {

        try {

            const saved = JSON.parse(
                localStorage.getItem("aureliaWishlist")
            );

            return Array.isArray(saved) ? saved : [];

        } catch (error) {

            return [];

        }

    }

    function saveWishlist(wishlist) {

        try {

            localStorage.setItem(
                "aureliaWishlist",
                JSON.stringify(wishlist)
            );

        } catch (error) {

            console.error("Unable to save wishlist:", error);

        }

    }

    wishlistButtons.forEach(function (button) {

        const productCard = button.closest(".product-card");

        const productName = productCard
            ? productCard.querySelector("h3").textContent.trim()
            : "Jewellery";

        const icon = button.querySelector("i");

        const wishlist = getWishlist();

        const alreadySaved = wishlist.includes(productName);

        if (alreadySaved && icon) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        }

        button.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            let currentWishlist = getWishlist();

            if (currentWishlist.includes(productName)) {

                currentWishlist = currentWishlist.filter(function (item) {

                    return item !== productName;

                });

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

                showNotification("Removed from your wishlist");

            } else {

                currentWishlist.push(productName);

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

                showNotification("Added to your wishlist");

            }

            saveWishlist(currentWishlist);

        });

    });


    /* =====================================================
       10. NEWSLETTER SUBSCRIPTION
    ===================================================== */

    const newsletterForm = document.getElementById("newsletterForm");

    const newsletterEmail = document.getElementById("newsletterEmail");

    const newsletterMessage = document.getElementById(
        "newsletterMessage"
    );

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = newsletterEmail.value.trim();

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                newsletterMessage.textContent =
                    "Please enter a valid email address.";

                return;

            }

            // Demo only: no email is sent to a server
            newsletterMessage.textContent =
                "Thank you for your interest in Aurelia Noor!";

            newsletterForm.reset();

        });

    }


    /* =====================================================
       11. SHOPPING CART COUNT
    ===================================================== */

    const cartCount = document.getElementById("cartCount");

    function updateCartCount() {

        if (!cartCount) return;

        try {

            const cart = JSON.parse(
                localStorage.getItem("aureliaCart")
            ) || [];

            let totalItems = 0;

            if (Array.isArray(cart)) {

                cart.forEach(function (item) {

                    totalItems += Number(item.quantity) || 1;

                });

            }

            cartCount.textContent = totalItems;

        } catch (error) {

            cartCount.textContent = "0";

        }

    }

    updateCartCount();


    /* =====================================================
       12. NOTIFICATION MESSAGE
    ===================================================== */

    function showNotification(message) {

        let notification = document.getElementById(
            "aureliaNotification"
        );

        if (!notification) {

            notification = document.createElement("div");

            notification.id = "aureliaNotification";

            notification.style.cssText = `
                position: fixed;
                right: 20px;
                bottom: 25px;
                z-index: 10000;
                background: #171613;
                color: #d6bd8b;
                padding: 15px 22px;
                font-size: 12px;
                letter-spacing: 1px;
                border: 1px solid #b99a62;
                opacity: 0;
                transform: translateY(15px);
                transition: all 0.3s ease;
                pointer-events: none;
            `;

            document.body.appendChild(notification);

        }

        notification.textContent = message;

        notification.style.opacity = "1";
        notification.style.transform = "translateY(0)";

        clearTimeout(notification.hideTimer);

        notification.hideTimer = setTimeout(function () {

            notification.style.opacity = "0";
            notification.style.transform = "translateY(15px)";

        }, 2500);

    }


    /* =====================================================
       13. THREE.JS 3D GEMSTONE
    ===================================================== */

    const gemstoneCanvas = document.getElementById(
        "gemstoneCanvas"
    );

    if (gemstoneCanvas && typeof THREE !== "undefined") {

        let scene;
        let camera;
        let renderer;
        let gemstone;
        let animationFrame;

        let isDragging = false;
        let previousMouseX = 0;
        let previousMouseY = 0;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


        // Create 3D scene
        scene = new THREE.Scene();

        // Camera
        camera = new THREE.PerspectiveCamera(
            45,
            1,
            0.1,
            100
        );

        camera.position.z = 5;


        // Renderer
        try {

            renderer = new THREE.WebGLRenderer({
                canvas: gemstoneCanvas,
                alpha: true,
                antialias: true
            });

        } catch (error) {

            console.error("3D rendering unavailable:", error);

        }


        if (renderer) {

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 2)
            );

            renderer.outputEncoding = THREE.sRGBEncoding;

            renderer.toneMapping = THREE.ACESFilmicToneMapping;

            renderer.toneMappingExposure = 1.25;


            // Gemstone geometry
            const geometry = new THREE.IcosahedronGeometry(
                1.35,
                0
            );

            // Refined crystal-like material
            const material = new THREE.MeshPhysicalMaterial({

                color: 0xd6bd8b,

                metalness: 0.15,

                roughness: 0.08,

                transmission: 0.55,

                thickness: 1.8,

                ior: 2.1,

                clearcoat: 1,

                clearcoatRoughness: 0.05,

                flatShading: true,

                side: THREE.DoubleSide

            });


            // Main gemstone
            gemstone = new THREE.Mesh(
                geometry,
                material
            );

            scene.add(gemstone);


            // Inner gemstone detail
            const innerGeometry = new THREE.OctahedronGeometry(
                0.75,
                0
            );

            const innerMaterial = new THREE.MeshPhysicalMaterial({

                color: 0xffffff,

                metalness: 0.1,

                roughness: 0.05,

                transmission: 0.8,

                thickness: 1,

                clearcoat: 1,

                flatShading: true

            });

            const innerGem = new THREE.Mesh(
                innerGeometry,
                innerMaterial
            );

            gemstone.add(innerGem);


            // Lighting
            const ambientLight = new THREE.AmbientLight(
                0xffffff,
                1.5
            );

            scene.add(ambientLight);


            const goldLight = new THREE.PointLight(
                0xd6bd8b,
                3,
                20
            );

            goldLight.position.set(3, 3, 4);

            scene.add(goldLight);


            const whiteLight = new THREE.PointLight(
                0xffffff,
                2,
                20
            );

            whiteLight.position.set(-3, -2, 4);

            scene.add(whiteLight);


            const backLight = new THREE.PointLight(
                0xb99a62,
                2,
                20
            );

            backLight.position.set(0, 3, -4);

            scene.add(backLight);


            // Set renderer size
            function resizeGemstone() {

                const width = gemstoneCanvas.clientWidth;
                const height = gemstoneCanvas.clientHeight;

                if (!width || !height) return;

                camera.aspect = width / height;

                camera.updateProjectionMatrix();

                renderer.setSize(
                    width,
                    height,
                    false
                );

            }

            resizeGemstone();

            if ("ResizeObserver" in window) {

                const gemstoneResizeObserver = new ResizeObserver(
                    resizeGemstone
                );

                gemstoneResizeObserver.observe(gemstoneCanvas.parentElement);

            } else {

                window.addEventListener(
                    "resize",
                    resizeGemstone
                );

            }


            // Rotation animation
            function animateGemstone() {

                animationFrame = requestAnimationFrame(
                    animateGemstone
                );

                if (!isDragging && !prefersReducedMotion) {

                    gemstone.rotation.y += 0.004;

                    gemstone.rotation.x += 0.0015;

                }

                renderer.render(scene, camera);

            }

            animateGemstone();


            // Mouse interaction
            gemstoneCanvas.addEventListener(
                "pointerdown",
                function (event) {

                    isDragging = true;

                    previousMouseX = event.clientX;
                    previousMouseY = event.clientY;

                    gemstoneCanvas.setPointerCapture(
                        event.pointerId
                    );

                }
            );


            gemstoneCanvas.addEventListener(
                "pointermove",
                function (event) {

                    if (!isDragging) return;

                    const deltaX =
                        event.clientX - previousMouseX;

                    const deltaY =
                        event.clientY - previousMouseY;

                    gemstone.rotation.y += deltaX * 0.01;

                    gemstone.rotation.x += deltaY * 0.01;

                    previousMouseX = event.clientX;
                    previousMouseY = event.clientY;

                }
            );


            function stopDragging() {

                isDragging = false;

            }

            gemstoneCanvas.addEventListener(
                "pointerup",
                stopDragging
            );

            gemstoneCanvas.addEventListener(
                "pointercancel",
                stopDragging
            );

            gemstoneCanvas.addEventListener(
                "lostpointercapture",
                stopDragging
            );


            // Pause rendering when page is hidden
            document.addEventListener(
                "visibilitychange",
                function () {

                    if (document.hidden) {

                        cancelAnimationFrame(animationFrame);

                    } else {

                        cancelAnimationFrame(animationFrame);

                        animateGemstone();

                    }

                }
            );

        }

    } else if (gemstoneCanvas) {

        console.warn(
            "Three.js could not load. Check the Three.js CDN connection."
        );

    }


    /* =====================================================
       14. SMOOTH INTERNAL NAVIGATION
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const target = document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            });

        }
    );


    /* =====================================================
       15. INITIAL PAGE SETUP
    ===================================================== */

    document.body.classList.add("page-loaded");

    console.log(
        "AURELIA NOOR | Website JavaScript Loaded Successfully"
    );

});
