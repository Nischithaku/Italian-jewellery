
const canvas = document.getElementById("jewellery3D");

if (canvas && window.THREE) {

    // ==========================================
    // 1. SCENE, CAMERA AND RENDERER
    // ==========================================

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        1,
        0.1,
        100
    );

    camera.position.set(0, 0.3, 6);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

// ==========================================
// REALISTIC JEWELLERY STUDIO ENVIRONMENT
// ==========================================

const envCanvas = document.createElement("canvas");

envCanvas.width = 1024;
envCanvas.height = 512;

const envCtx = envCanvas.getContext("2d");

// Dark luxury studio background
const envGradient = envCtx.createLinearGradient(
    0, 0, 0, 512
);

envGradient.addColorStop(0, "#77716a");
envGradient.addColorStop(0.35, "#29231b");
envGradient.addColorStop(0.7, "#100e0b");
envGradient.addColorStop(1, "#5b5142");

envCtx.fillStyle = envGradient;
envCtx.fillRect(0, 0, 1024, 512);

// Soft studio light panels
function addStudioLight(x, y, width, height, opacity) {

    const gradient = envCtx.createRadialGradient(
        x + width / 2,
        y + height / 2,
        5,
        x + width / 2,
        y + height / 2,
        width
    );

    gradient.addColorStop(0, `rgba(255,245,220,${opacity})`);
    gradient.addColorStop(1, "rgba(255,245,220,0)");

    envCtx.fillStyle = gradient;
    envCtx.fillRect(x, y, width, height);
}

addStudioLight(100, 50, 250, 300, 0.9);
addStudioLight(650, 40, 230, 300, 0.8);
addStudioLight(400, 180, 200, 200, 0.45);
addStudioLight(800, 300, 180, 150, 0.5);

// Create environment texture
const studioEnvMap = new THREE.CanvasTexture(envCanvas);

studioEnvMap.mapping = THREE.EquirectangularReflectionMapping;

studioEnvMap.needsUpdate = true;

// Apply environment reflections



    // ==========================================
    // 2. MAIN JEWELLERY GROUP
    // ==========================================

    const jewelleryGroup = new THREE.Group();
    scene.add(jewelleryGroup);
     jewelleryGroup.rotation.set(0, 0, 0);
    // ==========================================
    // 3. CREATE A FACETED DIAMOND
    // ==========================================



function createDiamond() {

    const geometry = new THREE.BufferGeometry();

    const positions = [];
    const colors = [];

    const segments = 16;

    const tableRadius = 0.34;
    const girdleRadius = 0.62;

    const tableY = 0.42;
    const girdleY = 0.10;
    const culetY = -0.68;

    const white = [0.78, 0.86, 1.0];
    const blue = [0.35, 0.58, 0.90];
    const pale = [0.58, 0.73, 0.95];

    function addTriangle(a, b, c, color) {

        [a, b, c].forEach(point => {

            positions.push(
                point.x,
                point.y,
                point.z
            );

            colors.push(
                color[0],
                color[1],
                color[2]
            );

        });

    }

    const tableCenter = new THREE.Vector3(0, tableY, 0);

    const table = [];
    const girdle = [];

    for (let i = 0; i < segments; i++) {

        const angle = (i / segments) * Math.PI * 2;

        table.push(
            new THREE.Vector3(
                Math.cos(angle) * tableRadius,
                tableY,
                Math.sin(angle) * tableRadius
            )
        );

        girdle.push(
            new THREE.Vector3(
                Math.cos(angle) * girdleRadius,
                girdleY,
                Math.sin(angle) * girdleRadius
            )
        );

    }

    // Diamond table

    for (let i = 0; i < segments; i++) {

        const next = (i + 1) % segments;

        addTriangle(
            tableCenter,
            table[i],
            table[next],
            white
        );

    }

    // Crown facets

    for (let i = 0; i < segments; i++) {

        const next = (i + 1) % segments;

        addTriangle(
            table[i],
            girdle[i],
            girdle[next],
            i % 2 === 0 ? pale : white
        );

        addTriangle(
            table[i],
            girdle[next],
            table[next],
            blue
        );

    }

    // Pavilion facets

    const culet = new THREE.Vector3(0, culetY, 0);

    for (let i = 0; i < segments; i++) {

        const next = (i + 1) % segments;

        addTriangle(
            girdle[i],
            culet,
            girdle[next],
            i % 2 === 0 ? white : blue
        );

    }

    // Geometry attributes

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(colors, 3)
    );

    geometry.computeVertexNormals();

    // Diamond material

    const material = new THREE.MeshPhysicalMaterial({

        color: 0xffffff,

        vertexColors: true,

        metalness: 0,

        roughness: 0.20,

        clearcoat: 1,

        clearcoatRoughness: 0.08,

        flatShading: true,

        side: THREE.DoubleSide

    });

    return new THREE.Mesh(geometry, material);

}



    const diamond = createDiamond();

    diamond.position.set(0, 0.60, 0);

    jewelleryGroup.add(diamond);

    // ==========================================
    // 4. LUXURY GOLD RING
    // ==========================================

    const ringGeometry = new THREE.TorusGeometry(
        0.95,
        0.085,
        32,
        120
    );

    

const goldMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xe5bd70,

    metalness: 1.0,

    roughness: 0.20,

    clearcoat: 1.0,

    clearcoatRoughness: 0.08,

    envMapIntensity: 1.0

});



    const ring = new THREE.Mesh(
        ringGeometry,
        goldMaterial
    );

    // Position the ring upright
ring.rotation.set(0, 0, 0);

// Give the ring a natural oval appearance
ring.scale.set(1, 1, 1);

// Position the band underneath the diamond
ring.position.y = -1.0;

    jewelleryGroup.add(ring);

    // ==========================================
    // 5. FOUR GOLD DIAMOND PRONGS
    // ==========================================

        
const prongMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xe8c77e,

    metalness: 1.0,

    roughness: 0.10,

    clearcoat: 1.0,

    clearcoatRoughness: 0.04,

    envMapIntensity: 2.0

});


   const prongPositions = [
    [-0.42, 0.42],
    [0.42, 0.42],
    [-0.42, -0.42],
    [0.42, -0.42]
];

    prongPositions.forEach(([x, z]) => {

        const prongGeometry =
    new THREE.CylinderGeometry(
        0.025,
        0.035,
        0.30,
        12
    );
        const prong = new THREE.Mesh(
            prongGeometry,
            prongMaterial
        );

        prong.position.set(
    x,
    0.78,
    z
);

        jewelleryGroup.add(prong);

        // Small rounded prong tip

        const tip = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.035, 12, 12
            ),
            prongMaterial
        );

        tip.position.set(
    x,
    0.95,
    z
);
        jewelleryGroup.add(tip);

    });

    // ==========================================
    // 6. LIGHTING AND HIGHLIGHTS
    // ==========================================

    const ambient = new THREE.AmbientLight(
        0xffffff,
        0.55
    );

    scene.add(ambient);

    const goldLight = new THREE.PointLight(
        0xffd28a,
        4,
        12
    );

    goldLight.position.set(3, 4, 4);

    scene.add(goldLight);

    const whiteLight = new THREE.PointLight(
        0xffffff,
        4,
        12
    );

    whiteLight.position.set(-3, 2, 4);

    scene.add(whiteLight);

    const blueLight = new THREE.PointLight(
        0x8bbfff,
        3,
        10
    );

    blueLight.position.set(0, -2, -4);

    scene.add(blueLight);

    const topLight = new THREE.PointLight(
        0xffedc4,
        3,
        10
    );

    topLight.position.set(0, 5, 2);

    scene.add(topLight);



    // ==========================================
    // 7. DIAMOND SPARKLE EFFECT
    // ==========================================

    const sparkleCanvas = document.createElement("canvas");
    sparkleCanvas.width = 128;
    sparkleCanvas.height = 128;

    const ctx = sparkleCanvas.getContext("2d");

    // Create a four-point star texture
    const gradient = ctx.createRadialGradient(
        64, 64, 0,
        64, 64, 64
    );

    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.15, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.4, "rgba(255,255,255,0.25)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);

    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(64, 5);
    ctx.lineTo(64, 123);
    ctx.moveTo(5, 64);
    ctx.lineTo(123, 64);
    ctx.stroke();

    const sparkleTexture = new THREE.CanvasTexture(
        sparkleCanvas
    );

    // Create sparkle group
    const sparkleGroup = new THREE.Group();
    jewelleryGroup.add(sparkleGroup);

    const sparklePositions = [
        [-0.75, 1.35, 0.15],
        [0.75, 1.45, 0.15],
        [-0.65, 0.75, 0.3],
        [0.65, 0.85, 0.3],
        [0, 1.75, 0.1],
        [-0.35, 1.9, 0.1],
        [0.45, 1.65, 0.1]
    ];

    const sparkles = [];

    sparklePositions.forEach((position, index) => {

        const material = new THREE.SpriteMaterial({
            map: sparkleTexture,
            color: index % 2 === 0
                ? 0xffffff
                : 0xffdf9e,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const sparkle = new THREE.Sprite(material);

        sparkle.position.set(...position);

        sparkle.scale.set(0.16, 0.16, 1);

        sparkle.userData.phase = index * 1.2;

        sparkleGroup.add(sparkle);

        sparkles.push(sparkle);

    });


    // ==========================================
    // 7. RESPONSIVE CANVAS
    // ==========================================

    function resizeScene() {

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(
            width,
            height,
            false
        );

    }

    resizeScene();

    window.addEventListener(
        "resize",
        resizeScene
    );

    // ==========================================
    // 8. 360 DEGREE DRAG INTERACTION
    // ==========================================

    let isRotating = true;
    let isDragging = false;

    let previousX = 0;
    let previousY = 0;

    canvas.addEventListener(
        "pointerdown",
        event => {

            isDragging = true;

            previousX = event.clientX;
            previousY = event.clientY;

            canvas.setPointerCapture(
                event.pointerId
            );

        }
    );

    canvas.addEventListener(
        "pointermove",
        event => {

            if (!isDragging) return;

            const deltaX =
                event.clientX - previousX;

            const deltaY =
                event.clientY - previousY;

            jewelleryGroup.rotation.y +=
                deltaX * 0.01;

            jewelleryGroup.rotation.x = THREE.MathUtils.clamp(
    jewelleryGroup.rotation.x + deltaY * 0.003,
    -0.25,
    0.25
);
            previousX = event.clientX;
            previousY = event.clientY;

        }
    );

    function stopDragging() {
        isDragging = false;
    }

    canvas.addEventListener(
        "pointerup",
        stopDragging
    );

    canvas.addEventListener(
        "pointercancel",
        stopDragging
    );

    // ==========================================
    // 9. PAUSE AND RESUME ROTATION
    // ==========================================

    const rotateButton =
        document.getElementById("rotateToggle");

    if (rotateButton) {

        rotateButton.addEventListener(
            "click",
            () => {

                isRotating = !isRotating;

                rotateButton.textContent =
                    isRotating
                    ? "Pause Rotation"
                    : "Start Rotation";

            }
        );

    }

    // ==========================================
    // 10. ZOOM CONTROLS
    // ==========================================

    const zoomIn =
        document.getElementById("showcaseZoomIn");

    const zoomOut =
        document.getElementById("showcaseZoomOut");

    if (zoomIn) {

        zoomIn.addEventListener(
            "click",
            () => {

                camera.position.z = Math.max(
                    2.5,
                    camera.position.z - 0.3
                );

            }
        );

    }

    if (zoomOut) {

        zoomOut.addEventListener(
            "click",
            () => {

                camera.position.z = Math.min(
                    7,
                    camera.position.z + 0.3
                );

            }
        );

    }

    // ==========================================
    // 11. CONTINUOUS 3D ANIMATION
    // ==========================================

    


function animate() {

    requestAnimationFrame(animate);

    // Rotate the jewellery
    if (isRotating && !isDragging) {
        jewelleryGroup.rotation.y += 0.004;
    }

    // Animate sparkles
    const time = performance.now() * 0.001;

    if (sparkles && sparkles.length) {

        sparkles.forEach((sparkle) => {

            const pulse =
                (Math.sin(time * 2.5 + sparkle.userData.phase) + 1) / 2;

            sparkle.material.opacity = pulse * 0.7;

            const size = 0.10 + pulse * 0.12;

            sparkle.scale.set(size, size, 1);

        });

    }

    // IMPORTANT: Render the scene
    renderer.render(scene, camera);

}

animate();
}