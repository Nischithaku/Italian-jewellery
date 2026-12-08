<<<<<<< HEAD

/* =====================================================
   AURELIA NOOR
   MAIN JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // 1. HEADER AND MOBILE NAVIGATION
    // ================================================

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 40);
    });

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        const icon = menuToggle.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");

            const icon = menuToggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-times");
        });
    });


    // ================================================
    // 2. SEARCH
    // ================================================

    const searchToggle = document.getElementById("searchToggle");
    const searchPanel = document.getElementById("searchPanel");
    const closeSearch = document.getElementById("closeSearch");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");

    searchToggle.addEventListener("click", () => {
        searchPanel.classList.toggle("open");

        if (searchPanel.classList.contains("open")) {
            searchInput.focus();
        }
    });

    closeSearch.addEventListener("click", () => {
        searchPanel.classList.remove("open");
    });

    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();

        if (!searchTerm) {
            alert("Please enter a jewellery name or category.");
            return;
        }

        const products = document.querySelectorAll(".product-card");

        let found = false;

        products.forEach(product => {
            const name = product.dataset.name.toLowerCase();
            const category = product.dataset.category.toLowerCase();

            const match = name.includes(searchTerm) ||
                          category.includes(searchTerm);

            product.classList.toggle("hide", !match);

            if (match) found = true;
        });

        document.querySelectorAll(".filter-btn").forEach(button => {
            button.classList.remove("active");
        });

        document.querySelector('[data-filter="all"]').classList.add("active");

        document.getElementById("signature").scrollIntoView({
            behavior: "smooth"
        });

        if (!found) {
            alert("No matching jewellery found. Please try another search.");
        }

        searchPanel.classList.remove("open");
    }

    searchButton.addEventListener("click", performSearch);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") performSearch();
    });


    // ================================================
    // 3. SCROLL REVEAL ANIMATION
    // ================================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // ================================================
    // 4. AUTHENTICATION MODAL
    // ================================================

    const authModal = document.getElementById("authModal");
    const accountButton = document.getElementById("accountButton");
    const accountLabel = document.getElementById("accountLabel");
    const closeAuth = document.getElementById("closeAuth");

    const signInForm = document.getElementById("signInForm");
    const signUpForm = document.getElementById("signUpForm");

    const authTabs = document.querySelectorAll(".auth-tab");
    const switchButtons = document.querySelectorAll("[data-switch]");

    const loginMessage = document.getElementById("loginMessage");
    const signupMessage = document.getElementById("signupMessage");

    function openAuthModal(tab = "signin") {
        authModal.classList.add("open");
        document.body.classList.add("modal-open");
        showAuthTab(tab);
    }

    function closeAuthModal() {
        authModal.classList.remove("open");
        document.body.classList.remove("modal-open");
        clearAuthMessages();
    }

    function clearAuthMessages() {
        loginMessage.textContent = "";
        signupMessage.textContent = "";

        loginMessage.className = "auth-message";
        signupMessage.className = "auth-message";
    }

    function showAuthTab(tab) {

        clearAuthMessages();

        const isSignIn = tab === "signin";

        signInForm.classList.toggle("hidden", !isSignIn);
        signUpForm.classList.toggle("hidden", isSignIn);

        authTabs.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.auth === tab
            );
        });
    }

    accountButton.addEventListener("click", () => {

        const currentUser = getCurrentUser();

        if (currentUser) {
            const shouldLogout = confirm(
                "Would you like to sign out of Aurelia Noor?"
            );

            if (shouldLogout) {
                localStorage.removeItem("aureliaNoorCurrentUser");
                updateAccountButton();
                alert("You have signed out successfully.");
            }

        } else {
            openAuthModal("signin");
        }

    });

    closeAuth.addEventListener("click", closeAuthModal);

    authModal.addEventListener("click", event => {
        if (event.target === authModal) {
            closeAuthModal();
        }
    });

    authTabs.forEach(button => {
        button.addEventListener("click", () => {
            showAuthTab(button.dataset.auth);
        });
    });

    switchButtons.forEach(button => {
        button.addEventListener("click", () => {
            showAuthTab(button.dataset.switch);
        });
    });


    // ================================================
    // 5. ACCOUNT STORAGE HELPERS
    // ================================================

    function getRegisteredUsers() {

        try {
            return JSON.parse(
                localStorage.getItem("aureliaNoorUsers")
            ) || [];
        } catch (error) {
            return [];
        }

    }

    function getCurrentUser() {

        try {
            return JSON.parse(
                localStorage.getItem("aureliaNoorCurrentUser")
            );
        } catch (error) {
            return null;
        }

    }

    function updateAccountButton() {

        const user = getCurrentUser();

        if (user) {
            accountLabel.textContent = user.name.split(" ")[0];
        } else {
            accountLabel.textContent = "Sign In";
        }

    }


    // ================================================
    // 6. SIGN UP
    // ================================================

    signUpForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const acceptTerms = document.getElementById("acceptTerms").checked;

        signupMessage.className = "auth-message";

        if (name.length < 2) {
            showSignupMessage("Please enter your full name.", "error");
            return;
        }

        if (password.length < 8) {
            showSignupMessage("Password must contain at least 8 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showSignupMessage("Your passwords do not match.", "error");
            return;
        }

        if (!acceptTerms) {
            showSignupMessage("Please accept the terms and privacy policy.", "error");
            return;
        }

        const users = getRegisteredUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showSignupMessage("An account with this email already exists.", "error");
            return;
        }

        /*
          FRONT-END DEMO ONLY:
          Passwords are stored in browser localStorage here.
          Never use this approach for real customer accounts.
          Production authentication requires a secure backend,
          password hashing and HTTPS.
        */

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem(
            "aureliaNoorUsers",
            JSON.stringify(users)
        );

        showSignupMessage(
            "Your account has been created. Please sign in.",
            "success"
        );

        signUpForm.reset();

        setTimeout(() => {
            showAuthTab("signin");
            document.getElementById("loginEmail").value = email;
        }, 1200);

    });

    function showSignupMessage(message, type) {
        signupMessage.textContent = message;
        signupMessage.className = "auth-message " + type;
    }


    // ================================================
    // 7. SIGN IN
    // ================================================

    signInForm.addEventListener("submit", event => {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = getRegisteredUsers();

        const matchedUser = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (!matchedUser) {
            loginMessage.textContent = "Incorrect email or password.";
            loginMessage.className = "auth-message error";
            return;
        }

        const currentUser = {
            name: matchedUser.name,
            email: matchedUser.email
        };

        localStorage.setItem(
            "aureliaNoorCurrentUser",
            JSON.stringify(currentUser)
        );

        loginMessage.textContent = "Welcome to Aurelia Noor.";
        loginMessage.className = "auth-message success";

        updateAccountButton();

        signInForm.reset();

        setTimeout(() => {
            closeAuthModal();
        }, 1000);

    });


    // ================================================
    // 8. FORGOT PASSWORD DEMO
    // ================================================

    document.getElementById("forgotPassword").addEventListener("click", () => {

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        if (!email) {
            loginMessage.textContent = "Please enter your email address first.";
            loginMessage.className = "auth-message error";
            return;
        }

        loginMessage.textContent =
            "Password recovery needs a connected email service. This demo cannot send a recovery email.";

        loginMessage.className = "auth-message error";

    });


    // ================================================
    // 9. PASSWORD SHOW / HIDE
    // ================================================

    document.querySelectorAll(".password-toggle").forEach(button => {

        button.addEventListener("click", () => {

            const target = document.getElementById(button.dataset.target);
            const icon = button.querySelector("i");

            if (target.type === "password") {
                target.type = "text";
                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");
            } else {
                target.type = "password";
                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");
            }

        });

    });

    updateAccountButton();


    // ================================================
    // 10. PRODUCT FILTERS
    // ================================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(filter => {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            productCards.forEach(card => {

                const matches =
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory;

                card.classList.toggle("hide", !matches);

            });

        });

    });


    // ================================================
    // 11. PRODUCT QUICK VIEW
    // ================================================

    const productModal = document.getElementById("productModal");
    const closeProduct = document.getElementById("closeProduct");

    const quickProductName = document.getElementById("quickProductName");
    const quickProductPrice = document.getElementById("quickProductPrice");
    const quickAddButton = document.getElementById("quickAddButton");

    let selectedQuickProduct = null;

    document.querySelectorAll(".quick-view").forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".product-card");

            selectedQuickProduct = {
                name: card.dataset.name,
                price: Number(card.dataset.price)
            };

            quickProductName.textContent = selectedQuickProduct.name;

            quickProductPrice.textContent =
                "₹" + selectedQuickProduct.price.toLocaleString("en-IN");

            productModal.classList.add("open");
            document.body.classList.add("modal-open");

        });

    });

    closeProduct.addEventListener("click", () => {
        productModal.classList.remove("open");
        document.body.classList.remove("modal-open");
    });

    productModal.addEventListener("click", event => {

        if (event.target === productModal) {
            productModal.classList.remove("open");
            document.body.classList.remove("modal-open");
        }

    });


    // ================================================
    // 12. SHOPPING BAG
    // ================================================

    const bagToggle = document.getElementById("bagToggle");
    const bagDrawer = document.getElementById("bagDrawer");
    const drawerOverlay = document.getElementById("drawerOverlay");
    const closeBag = document.getElementById("closeBag");

    const bagItems = document.getElementById("bagItems");
    const bagCount = document.getElementById("bagCount");
    const bagTotal = document.getElementById("bagTotal");

    let shoppingBag = loadBag();

    function loadBag() {

        try {
            return JSON.parse(
                localStorage.getItem("aureliaNoorBag")
            ) || [];
        } catch (error) {
            return [];
        }

    }

    function saveBag() {

        localStorage.setItem(
            "aureliaNoorBag",
            JSON.stringify(shoppingBag)
        );

    }

    function addToBag(product) {

        const existingItem = shoppingBag.find(
            item => item.name === product.name
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            shoppingBag.push({
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }

        saveBag();
        renderBag();

    }

    document.querySelectorAll(".add-bag").forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".product-card");

            const product = {
                name: card.dataset.name,
                price: Number(card.dataset.price)
            };

            addToBag(product);

            button.innerHTML = '<i class="fas fa-check"></i>';

            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-plus"></i>';
            }, 1000);

        });

    });

    quickAddButton.addEventListener("click", () => {

        if (!selectedQuickProduct) return;

        addToBag(selectedQuickProduct);

        productModal.classList.remove("open");
        document.body.classList.remove("modal-open");

        openBagDrawer();

    });


    function renderBag() {

        bagItems.innerHTML = "";

        let totalQuantity = 0;
        let totalPrice = 0;

        if (shoppingBag.length === 0) {

            bagItems.innerHTML =
                '<p class="empty-bag">Your bag is currently empty.</p>';

        } else {

            shoppingBag.forEach((item, index) => {

                totalQuantity += item.quantity;
                totalPrice += item.price * item.quantity;

                const itemElement = document.createElement("div");
                itemElement.className = "bag-item";

                const details = document.createElement("div");

                const name = document.createElement("h4");
                name.textContent = item.name;

                const price = document.createElement("p");
                price.textContent =
                    "₹" + item.price.toLocaleString("en-IN");

                const controls = document.createElement("div");
                controls.className = "quantity-controls";

                const decrease = document.createElement("button");
                decrease.textContent = "−";
                decrease.setAttribute("aria-label", "Decrease quantity");

                const quantity = document.createElement("span");
                quantity.textContent = item.quantity;

                const increase = document.createElement("button");
                increase.textContent = "+";
                increase.setAttribute("aria-label", "Increase quantity");

                decrease.addEventListener("click", () => {
                    updateQuantity(index, -1);
                });

                increase.addEventListener("click", () => {
                    updateQuantity(index, 1);
                });

                controls.append(decrease, quantity, increase);
                details.append(name, price, controls);

                const remove = document.createElement("button");
                remove.className = "remove-item";
                remove.textContent = "REMOVE";

                remove.addEventListener("click", () => {
                    shoppingBag.splice(index, 1);
                    saveBag();
                    renderBag();
                });

                itemElement.append(details, remove);
                bagItems.appendChild(itemElement);

            });

        }

        bagCount.textContent = totalQuantity;

        bagTotal.textContent =
            "₹" + totalPrice.toLocaleString("en-IN");

    }


    function updateQuantity(index, change) {

        shoppingBag[index].quantity += change;

        if (shoppingBag[index].quantity <= 0) {
            shoppingBag.splice(index, 1);
        }

        saveBag();
        renderBag();

    }


    function openBagDrawer() {

        bagDrawer.classList.add("open");
        drawerOverlay.classList.add("open");
        document.body.classList.add("modal-open");

    }

    function closeBagDrawer() {

        bagDrawer.classList.remove("open");
        drawerOverlay.classList.remove("open");
        document.body.classList.remove("modal-open");

    }

    bagToggle.addEventListener("click", openBagDrawer);
    closeBag.addEventListener("click", closeBagDrawer);
    drawerOverlay.addEventListener("click", closeBagDrawer);

    document.getElementById("checkoutButton").addEventListener("click", () => {

        if (shoppingBag.length === 0) {
            alert("Your shopping bag is empty.");
            return;
        }

        const orderSummary = shoppingBag.map(item =>
            `${item.name} x ${item.quantity}`
        ).join("\n");

        const message =
            "Hello Aurelia Noor,\n\nI would like to enquire about:\n" +
            orderSummary +
            "\n\nPlease contact me with further details.";

        window.location.href =
            "mailto:concierge@aurelianoor.example?subject=" +
            encodeURIComponent("Jewellery Enquiry") +
            "&body=" +
            encodeURIComponent(message);

    });

    renderBag();


    // ================================================
    // 13. NEWSLETTER
    // ================================================

    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterEmail = document.getElementById("newsletterEmail");
    const newsletterMessage = document.getElementById("newsletterMessage");

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        const email = newsletterEmail.value.trim().toLowerCase();

        if (!email) return;

        let subscribers = [];

        try {
            subscribers = JSON.parse(
                localStorage.getItem("aureliaNoorSubscribers")
            ) || [];
        } catch (error) {
            subscribers = [];
        }

        if (subscribers.includes(email)) {
            newsletterMessage.textContent =
                "This email is already subscribed.";
            return;
        }

        subscribers.push(email);

        localStorage.setItem(
            "aureliaNoorSubscribers",
            JSON.stringify(subscribers)
        );

        newsletterMessage.textContent =
            "Thank you for joining the Aurelia Noor journal.";

        newsletterForm.reset();

    });


    // ================================================
    // 14. THREE.JS 3D DIAMOND
    // ================================================

    const gemCanvas = document.getElementById("gemCanvas");

    if (gemCanvas && window.THREE) {

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            45,
            1,
            0.1,
            100
        );

        camera.position.z = 5.2;

        const renderer = new THREE.WebGLRenderer({
            canvas: gemCanvas,
            alpha: true,
            antialias: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        renderer.outputEncoding = THREE.sRGBEncoding;

        if ("ACESFilmicToneMapping" in THREE) {
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.15;
        }

        const ambientLight = new THREE.AmbientLight(
            0xffffff,
            0.9
        );

        scene.add(ambientLight);

        const mainLight = new THREE.PointLight(
            0xffffff,
            2.4
        );

        mainLight.position.set(3, 4, 4);
        scene.add(mainLight);

        const goldLight = new THREE.PointLight(
            0xd6b56f,
            2
        );

        goldLight.position.set(-3, -2, 3);
        scene.add(goldLight);

        const rimLight = new THREE.PointLight(
            0xffffff,
            1.8
        );

        rimLight.position.set(0, 3, -3);
        scene.add(rimLight);


        const diamondGeometry = new THREE.OctahedronGeometry(
            1.45,
            0
        );

        const diamondMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xe5f0f5,
            metalness: 0.08,
            roughness: 0.04,
            transmission: 0.7,
            thickness: 1.5,
            transparent: true,
            opacity: 0.95,
            clearcoat: 1,
            clearcoatRoughness: 0.02,
            flatShading: true
        });

        const diamond = new THREE.Mesh(
            diamondGeometry,
            diamondMaterial
        );

        scene.add(diamond);


        // Fine gold wireframe detail

        const wireGeometry = new THREE.EdgesGeometry(
            diamondGeometry
        );

        const wireMaterial = new THREE.LineBasicMaterial({
            color: 0xc2a36d,
            transparent: true,
            opacity: 0.75
        });

        const diamondEdges = new THREE.LineSegments(
            wireGeometry,
            wireMaterial
        );

        diamond.add(diamondEdges);


        // Mouse interaction

        let targetRotationX = 0;
        let targetRotationY = 0;

        gemCanvas.addEventListener("pointermove", event => {

            const rect = gemCanvas.getBoundingClientRect();

            const mouseX =
                (event.clientX - rect.left) / rect.width;

            const mouseY =
                (event.clientY - rect.top) / rect.height;

            targetRotationY = (mouseX - 0.5) * 1.2;
            targetRotationX = (mouseY - 0.5) * 0.8;

        });

        gemCanvas.addEventListener("pointerleave", () => {
            targetRotationX = 0;
            targetRotationY = 0;
        });


        function resizeGem() {

            const width = gemCanvas.clientWidth;
            const height = gemCanvas.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height, false);

        }

        resizeGem();

        if ("ResizeObserver" in window) {
            const resizeObserver = new ResizeObserver(resizeGem);
            resizeObserver.observe(gemCanvas.parentElement);
        } else {
            window.addEventListener("resize", resizeGem);
        }


        const clock = new THREE.Clock();

        function animateGem() {

            requestAnimationFrame(animateGem);

            const elapsed = clock.getElapsedTime();

            diamond.rotation.y +=
                (targetRotationY + elapsed * 0.12 - diamond.rotation.y) * 0.035;

            diamond.rotation.x +=
                (targetRotationX - diamond.rotation.x) * 0.035;

            diamond.position.y = Math.sin(elapsed * 0.7) * 0.08;

            renderer.render(scene, camera);

        }

        animateGem();

    } else if (gemCanvas) {

        const context = gemCanvas.getContext("2d");

        if (context) {
            context.fillStyle = "#b99a62";
            context.font = "16px Georgia";
            context.textAlign = "center";
            context.fillText(
                "3D gemstone requires WebGL and Three.js",
                gemCanvas.width / 2,
                100
            );
        }

    }


    // ================================================
    // 15. ESCAPE KEY CLOSES OPEN PANELS
    // ================================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeAuthModal();

            productModal.classList.remove("open");

            closeBagDrawer();

            searchPanel.classList.remove("open");

        }

    });

});
// MOBILE HERO VIDEO PLAYBACK

document.addEventListener("DOMContentLoaded", function () {

    const heroVideo = document.getElementById("heroVideo");

    if (!heroVideo) return;

    heroVideo.muted = true;
    heroVideo.playsInline = true;

    const playVideo = () => {
        heroVideo.play().catch(error => {
            console.log("Hero video autoplay:", error);
        });
    };

    playVideo();

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            playVideo();
        }
    });

});
=======

/* =====================================================
   AURELIA NOOR
   MAIN JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // 1. HEADER AND MOBILE NAVIGATION
    // ================================================

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 40);
    });

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        const icon = menuToggle.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");

            const icon = menuToggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-times");
        });
    });


    // ================================================
    // 2. SEARCH
    // ================================================

    const searchToggle = document.getElementById("searchToggle");
    const searchPanel = document.getElementById("searchPanel");
    const closeSearch = document.getElementById("closeSearch");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");

    searchToggle.addEventListener("click", () => {
        searchPanel.classList.toggle("open");

        if (searchPanel.classList.contains("open")) {
            searchInput.focus();
        }
    });

    closeSearch.addEventListener("click", () => {
        searchPanel.classList.remove("open");
    });

    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();

        if (!searchTerm) {
            alert("Please enter a jewellery name or category.");
            return;
        }

        const products = document.querySelectorAll(".product-card");

        let found = false;

        products.forEach(product => {
            const name = product.dataset.name.toLowerCase();
            const category = product.dataset.category.toLowerCase();

            const match = name.includes(searchTerm) ||
                          category.includes(searchTerm);

            product.classList.toggle("hide", !match);

            if (match) found = true;
        });

        document.querySelectorAll(".filter-btn").forEach(button => {
            button.classList.remove("active");
        });

        document.querySelector('[data-filter="all"]').classList.add("active");

        document.getElementById("signature").scrollIntoView({
            behavior: "smooth"
        });

        if (!found) {
            alert("No matching jewellery found. Please try another search.");
        }

        searchPanel.classList.remove("open");
    }

    searchButton.addEventListener("click", performSearch);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") performSearch();
    });


    // ================================================
    // 3. SCROLL REVEAL ANIMATION
    // ================================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // ================================================
    // 4. AUTHENTICATION MODAL
    // ================================================

    const authModal = document.getElementById("authModal");
    const accountButton = document.getElementById("accountButton");
    const accountLabel = document.getElementById("accountLabel");
    const closeAuth = document.getElementById("closeAuth");

    const signInForm = document.getElementById("signInForm");
    const signUpForm = document.getElementById("signUpForm");

    const authTabs = document.querySelectorAll(".auth-tab");
    const switchButtons = document.querySelectorAll("[data-switch]");

    const loginMessage = document.getElementById("loginMessage");
    const signupMessage = document.getElementById("signupMessage");

    function openAuthModal(tab = "signin") {
        authModal.classList.add("open");
        document.body.classList.add("modal-open");
        showAuthTab(tab);
    }

    function closeAuthModal() {
        authModal.classList.remove("open");
        document.body.classList.remove("modal-open");
        clearAuthMessages();
    }

    function clearAuthMessages() {
        loginMessage.textContent = "";
        signupMessage.textContent = "";

        loginMessage.className = "auth-message";
        signupMessage.className = "auth-message";
    }

    function showAuthTab(tab) {

        clearAuthMessages();

        const isSignIn = tab === "signin";

        signInForm.classList.toggle("hidden", !isSignIn);
        signUpForm.classList.toggle("hidden", isSignIn);

        authTabs.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.auth === tab
            );
        });
    }

    accountButton.addEventListener("click", () => {

        const currentUser = getCurrentUser();

        if (currentUser) {
            const shouldLogout = confirm(
                "Would you like to sign out of Aurelia Noor?"
            );

            if (shouldLogout) {
                localStorage.removeItem("aureliaNoorCurrentUser");
                updateAccountButton();
                alert("You have signed out successfully.");
            }

        } else {
            openAuthModal("signin");
        }

    });

    closeAuth.addEventListener("click", closeAuthModal);

    authModal.addEventListener("click", event => {
        if (event.target === authModal) {
            closeAuthModal();
        }
    });

    authTabs.forEach(button => {
        button.addEventListener("click", () => {
            showAuthTab(button.dataset.auth);
        });
    });

    switchButtons.forEach(button => {
        button.addEventListener("click", () => {
            showAuthTab(button.dataset.switch);
        });
    });


    // ================================================
    // 5. ACCOUNT STORAGE HELPERS
    // ================================================

    function getRegisteredUsers() {

        try {
            return JSON.parse(
                localStorage.getItem("aureliaNoorUsers")
            ) || [];
        } catch (error) {
            return [];
        }

    }

    function getCurrentUser() {

        try {
            return JSON.parse(
                localStorage.getItem("aureliaNoorCurrentUser")
            );
        } catch (error) {
            return null;
        }

    }

    function updateAccountButton() {

        const user = getCurrentUser();

        if (user) {
            accountLabel.textContent = user.name.split(" ")[0];
        } else {
            accountLabel.textContent = "Sign In";
        }

    }


    // ================================================
    // 6. SIGN UP
    // ================================================

    signUpForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const acceptTerms = document.getElementById("acceptTerms").checked;

        signupMessage.className = "auth-message";

        if (name.length < 2) {
            showSignupMessage("Please enter your full name.", "error");
            return;
        }

        if (password.length < 8) {
            showSignupMessage("Password must contain at least 8 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showSignupMessage("Your passwords do not match.", "error");
            return;
        }

        if (!acceptTerms) {
            showSignupMessage("Please accept the terms and privacy policy.", "error");
            return;
        }

        const users = getRegisteredUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showSignupMessage("An account with this email already exists.", "error");
            return;
        }

        /*
          FRONT-END DEMO ONLY:
          Passwords are stored in browser localStorage here.
          Never use this approach for real customer accounts.
          Production authentication requires a secure backend,
          password hashing and HTTPS.
        */

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem(
            "aureliaNoorUsers",
            JSON.stringify(users)
        );

        showSignupMessage(
            "Your account has been created. Please sign in.",
            "success"
        );

        signUpForm.reset();

        setTimeout(() => {
            showAuthTab("signin");
            document.getElementById("loginEmail").value = email;
        }, 1200);

    });

    function showSignupMessage(message, type) {
        signupMessage.textContent = message;
        signupMessage.className = "auth-message " + type;
    }


    // ================================================
    // 7. SIGN IN
    // ================================================

    signInForm.addEventListener("submit", event => {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = getRegisteredUsers();

        const matchedUser = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (!matchedUser) {
            loginMessage.textContent = "Incorrect email or password.";
            loginMessage.className = "auth-message error";
            return;
        }

        const currentUser = {
            name: matchedUser.name,
            email: matchedUser.email
        };

        localStorage.setItem(
            "aureliaNoorCurrentUser",
            JSON.stringify(currentUser)
        );

        loginMessage.textContent = "Welcome to Aurelia Noor.";
        loginMessage.className = "auth-message success";

        updateAccountButton();

        signInForm.reset();

        setTimeout(() => {
            closeAuthModal();
        }, 1000);

    });


    // ================================================
    // 8. FORGOT PASSWORD DEMO
    // ================================================

    document.getElementById("forgotPassword").addEventListener("click", () => {

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        if (!email) {
            loginMessage.textContent = "Please enter your email address first.";
            loginMessage.className = "auth-message error";
            return;
        }

        loginMessage.textContent =
            "Password recovery needs a connected email service. This demo cannot send a recovery email.";

        loginMessage.className = "auth-message error";

    });


    // ================================================
    // 9. PASSWORD SHOW / HIDE
    // ================================================

    document.querySelectorAll(".password-toggle").forEach(button => {

        button.addEventListener("click", () => {

            const target = document.getElementById(button.dataset.target);
            const icon = button.querySelector("i");

            if (target.type === "password") {
                target.type = "text";
                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");
            } else {
                target.type = "password";
                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");
            }

        });

    });

    updateAccountButton();


    // ================================================
    // 10. PRODUCT FILTERS
    // ================================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(filter => {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            productCards.forEach(card => {

                const matches =
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory;

                card.classList.toggle("hide", !matches);

            });

        });

    });


    // ================================================
    // 11. PRODUCT QUICK VIEW
    // ================================================

    const productModal = document.getElementById("productModal");
    const closeProduct = document.getElementById("closeProduct");

    const quickProductName = document.getElementById("quickProductName");
    const quickProductPrice = document.getElementById("quickProductPrice");
    const quickAddButton = document.getElementById("quickAddButton");

    let selectedQuickProduct = null;

    document.querySelectorAll(".quick-view").forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".product-card");

            selectedQuickProduct = {
                name: card.dataset.name,
                price: Number(card.dataset.price)
            };

            quickProductName.textContent = selectedQuickProduct.name;

            quickProductPrice.textContent =
                "₹" + selectedQuickProduct.price.toLocaleString("en-IN");

            productModal.classList.add("open");
            document.body.classList.add("modal-open");

        });

    });

    closeProduct.addEventListener("click", () => {
        productModal.classList.remove("open");
        document.body.classList.remove("modal-open");
    });

    productModal.addEventListener("click", event => {

        if (event.target === productModal) {
            productModal.classList.remove("open");
            document.body.classList.remove("modal-open");
        }

    });


    // ================================================
    // 12. SHOPPING BAG
    // ================================================

    const bagToggle = document.getElementById("bagToggle");
    const bagDrawer = document.getElementById("bagDrawer");
    const drawerOverlay = document.getElementById("drawerOverlay");
    const closeBag = document.getElementById("closeBag");

    const bagItems = document.getElementById("bagItems");
    const bagCount = document.getElementById("bagCount");
    const bagTotal = document.getElementById("bagTotal");

    let shoppingBag = loadBag();

    function loadBag() {

        try {
            return JSON.parse(
                localStorage.getItem("aureliaNoorBag")
            ) || [];
        } catch (error) {
            return [];
        }

    }

    function saveBag() {

        localStorage.setItem(
            "aureliaNoorBag",
            JSON.stringify(shoppingBag)
        );

    }

    function addToBag(product) {

        const existingItem = shoppingBag.find(
            item => item.name === product.name
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            shoppingBag.push({
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }

        saveBag();
        renderBag();

    }

    document.querySelectorAll(".add-bag").forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".product-card");

            const product = {
                name: card.dataset.name,
                price: Number(card.dataset.price)
            };

            addToBag(product);

            button.innerHTML = '<i class="fas fa-check"></i>';

            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-plus"></i>';
            }, 1000);

        });

    });

    quickAddButton.addEventListener("click", () => {

        if (!selectedQuickProduct) return;

        addToBag(selectedQuickProduct);

        productModal.classList.remove("open");
        document.body.classList.remove("modal-open");

        openBagDrawer();

    });


    function renderBag() {

        bagItems.innerHTML = "";

        let totalQuantity = 0;
        let totalPrice = 0;

        if (shoppingBag.length === 0) {

            bagItems.innerHTML =
                '<p class="empty-bag">Your bag is currently empty.</p>';

        } else {

            shoppingBag.forEach((item, index) => {

                totalQuantity += item.quantity;
                totalPrice += item.price * item.quantity;

                const itemElement = document.createElement("div");
                itemElement.className = "bag-item";

                const details = document.createElement("div");

                const name = document.createElement("h4");
                name.textContent = item.name;

                const price = document.createElement("p");
                price.textContent =
                    "₹" + item.price.toLocaleString("en-IN");

                const controls = document.createElement("div");
                controls.className = "quantity-controls";

                const decrease = document.createElement("button");
                decrease.textContent = "−";
                decrease.setAttribute("aria-label", "Decrease quantity");

                const quantity = document.createElement("span");
                quantity.textContent = item.quantity;

                const increase = document.createElement("button");
                increase.textContent = "+";
                increase.setAttribute("aria-label", "Increase quantity");

                decrease.addEventListener("click", () => {
                    updateQuantity(index, -1);
                });

                increase.addEventListener("click", () => {
                    updateQuantity(index, 1);
                });

                controls.append(decrease, quantity, increase);
                details.append(name, price, controls);

                const remove = document.createElement("button");
                remove.className = "remove-item";
                remove.textContent = "REMOVE";

                remove.addEventListener("click", () => {
                    shoppingBag.splice(index, 1);
                    saveBag();
                    renderBag();
                });

                itemElement.append(details, remove);
                bagItems.appendChild(itemElement);

            });

        }

        bagCount.textContent = totalQuantity;

        bagTotal.textContent =
            "₹" + totalPrice.toLocaleString("en-IN");

    }


    function updateQuantity(index, change) {

        shoppingBag[index].quantity += change;

        if (shoppingBag[index].quantity <= 0) {
            shoppingBag.splice(index, 1);
        }

        saveBag();
        renderBag();

    }


    function openBagDrawer() {

        bagDrawer.classList.add("open");
        drawerOverlay.classList.add("open");
        document.body.classList.add("modal-open");

    }

    function closeBagDrawer() {

        bagDrawer.classList.remove("open");
        drawerOverlay.classList.remove("open");
        document.body.classList.remove("modal-open");

    }

    bagToggle.addEventListener("click", openBagDrawer);
    closeBag.addEventListener("click", closeBagDrawer);
    drawerOverlay.addEventListener("click", closeBagDrawer);

    document.getElementById("checkoutButton").addEventListener("click", () => {

        if (shoppingBag.length === 0) {
            alert("Your shopping bag is empty.");
            return;
        }

        const orderSummary = shoppingBag.map(item =>
            `${item.name} x ${item.quantity}`
        ).join("\n");

        const message =
            "Hello Aurelia Noor,\n\nI would like to enquire about:\n" +
            orderSummary +
            "\n\nPlease contact me with further details.";

        window.location.href =
            "mailto:concierge@aurelianoor.example?subject=" +
            encodeURIComponent("Jewellery Enquiry") +
            "&body=" +
            encodeURIComponent(message);

    });

    renderBag();


    // ================================================
    // 13. NEWSLETTER
    // ================================================

    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterEmail = document.getElementById("newsletterEmail");
    const newsletterMessage = document.getElementById("newsletterMessage");

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        const email = newsletterEmail.value.trim().toLowerCase();

        if (!email) return;

        let subscribers = [];

        try {
            subscribers = JSON.parse(
                localStorage.getItem("aureliaNoorSubscribers")
            ) || [];
        } catch (error) {
            subscribers = [];
        }

        if (subscribers.includes(email)) {
            newsletterMessage.textContent =
                "This email is already subscribed.";
            return;
        }

        subscribers.push(email);

        localStorage.setItem(
            "aureliaNoorSubscribers",
            JSON.stringify(subscribers)
        );

        newsletterMessage.textContent =
            "Thank you for joining the Aurelia Noor journal.";

        newsletterForm.reset();

    });


    // ================================================
    // 14. THREE.JS 3D DIAMOND
    // ================================================

    const gemCanvas = document.getElementById("gemCanvas");

    if (gemCanvas && window.THREE) {

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            45,
            1,
            0.1,
            100
        );

        camera.position.z = 5.2;

        const renderer = new THREE.WebGLRenderer({
            canvas: gemCanvas,
            alpha: true,
            antialias: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        renderer.outputEncoding = THREE.sRGBEncoding;

        if ("ACESFilmicToneMapping" in THREE) {
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.15;
        }

        const ambientLight = new THREE.AmbientLight(
            0xffffff,
            0.9
        );

        scene.add(ambientLight);

        const mainLight = new THREE.PointLight(
            0xffffff,
            2.4
        );

        mainLight.position.set(3, 4, 4);
        scene.add(mainLight);

        const goldLight = new THREE.PointLight(
            0xd6b56f,
            2
        );

        goldLight.position.set(-3, -2, 3);
        scene.add(goldLight);

        const rimLight = new THREE.PointLight(
            0xffffff,
            1.8
        );

        rimLight.position.set(0, 3, -3);
        scene.add(rimLight);


        const diamondGeometry = new THREE.OctahedronGeometry(
            1.45,
            0
        );

        const diamondMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xe5f0f5,
            metalness: 0.08,
            roughness: 0.04,
            transmission: 0.7,
            thickness: 1.5,
            transparent: true,
            opacity: 0.95,
            clearcoat: 1,
            clearcoatRoughness: 0.02,
            flatShading: true
        });

        const diamond = new THREE.Mesh(
            diamondGeometry,
            diamondMaterial
        );

        scene.add(diamond);


        // Fine gold wireframe detail

        const wireGeometry = new THREE.EdgesGeometry(
            diamondGeometry
        );

        const wireMaterial = new THREE.LineBasicMaterial({
            color: 0xc2a36d,
            transparent: true,
            opacity: 0.75
        });

        const diamondEdges = new THREE.LineSegments(
            wireGeometry,
            wireMaterial
        );

        diamond.add(diamondEdges);


        // Mouse interaction

        let targetRotationX = 0;
        let targetRotationY = 0;

        gemCanvas.addEventListener("pointermove", event => {

            const rect = gemCanvas.getBoundingClientRect();

            const mouseX =
                (event.clientX - rect.left) / rect.width;

            const mouseY =
                (event.clientY - rect.top) / rect.height;

            targetRotationY = (mouseX - 0.5) * 1.2;
            targetRotationX = (mouseY - 0.5) * 0.8;

        });

        gemCanvas.addEventListener("pointerleave", () => {
            targetRotationX = 0;
            targetRotationY = 0;
        });


        function resizeGem() {

            const width = gemCanvas.clientWidth;
            const height = gemCanvas.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height, false);

        }

        resizeGem();

        if ("ResizeObserver" in window) {
            const resizeObserver = new ResizeObserver(resizeGem);
            resizeObserver.observe(gemCanvas.parentElement);
        } else {
            window.addEventListener("resize", resizeGem);
        }


        const clock = new THREE.Clock();

        function animateGem() {

            requestAnimationFrame(animateGem);

            const elapsed = clock.getElapsedTime();

            diamond.rotation.y +=
                (targetRotationY + elapsed * 0.12 - diamond.rotation.y) * 0.035;

            diamond.rotation.x +=
                (targetRotationX - diamond.rotation.x) * 0.035;

            diamond.position.y = Math.sin(elapsed * 0.7) * 0.08;

            renderer.render(scene, camera);

        }

        animateGem();

    } else if (gemCanvas) {

        const context = gemCanvas.getContext("2d");

        if (context) {
            context.fillStyle = "#b99a62";
            context.font = "16px Georgia";
            context.textAlign = "center";
            context.fillText(
                "3D gemstone requires WebGL and Three.js",
                gemCanvas.width / 2,
                100
            );
        }

    }


    // ================================================
    // 15. ESCAPE KEY CLOSES OPEN PANELS
    // ================================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeAuthModal();

            productModal.classList.remove("open");

            closeBagDrawer();

            searchPanel.classList.remove("open");

        }

    });

});
>>>>>>> 604e3d57b73afe885e3c6ddb5281a8b28628d97c
