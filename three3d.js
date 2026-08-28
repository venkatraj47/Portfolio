// three3d.js - Hero 3D WebGL Interactive Composition
import * as THREE from 'three';

export function initHero3D() {
  const canvas = document.getElementById("threeHeroCanvas");
  if (!canvas) return;

  const container = canvas.parentElement;
  let renderer, scene, camera;
  let shapesGroup = new THREE.Group();
  let animationId;

  // Interactivity pointer tracker
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;

  if (prefersReducedMotion) {
    // If reduced motion, we can render a simple static frame or skip WebGL
    container.style.display = 'none'; // Will fallback to CSS gradients
    return { destroy: () => {} };
  }

  // Initialize Three.js Scene
  try {
    scene = new THREE.Scene();
    
    // Camera
    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 12;

    // Renderer
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: !isMobile // Disable on mobile to save performance
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false; // No shadows needed for glass style
    
    // Add shapes group
    scene.add(shapesGroup);
    
    // Create Glass Materials
    // Blue glass
    const blueGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.6,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.7, // Glass transmission
      ior: 1.5,
      thickness: 1.2,
      depthWrite: false
    });

    // Purple/Pink glass
    const pinkGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xec4899,
      transparent: true,
      opacity: 0.5,
      roughness: 0.15,
      metalness: 0.1,
      transmission: 0.65,
      ior: 1.5,
      thickness: 1.0,
      depthWrite: false
    });

    // Clean cyan glass
    const cyanGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.55,
      roughness: 0.05,
      metalness: 0.2,
      transmission: 0.8,
      ior: 1.45,
      thickness: 0.8,
      depthWrite: false
    });

    // Wireframe glowing material
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    // 1. Database Stack Cylinder Shape
    const dbGroup = new THREE.Group();
    const diskGeo = new THREE.CylinderGeometry(1.2, 1.2, 0.25, 32);
    for (let i = 0; i < 3; i++) {
      const disk = new THREE.Mesh(diskGeo, blueGlassMat);
      disk.position.y = (i - 1) * 0.4;
      dbGroup.add(disk);
    }
    dbGroup.position.set(-2.5, 1.5, 0);
    shapesGroup.add(dbGroup);

    // 2. Cloud computing soft cluster (nested spheres)
    const cloudGroup = new THREE.Group();
    const sphereGeo = new THREE.SphereGeometry(0.8, 32, 32);
    
    const centerSphere = new THREE.Mesh(sphereGeo, cyanGlassMat);
    cloudGroup.add(centerSphere);
    
    const leftSphere = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 24), cyanGlassMat);
    leftSphere.position.set(-0.7, -0.2, 0.1);
    cloudGroup.add(leftSphere);

    const rightSphere = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 24), cyanGlassMat);
    rightSphere.position.set(0.7, -0.2, -0.1);
    cloudGroup.add(rightSphere);

    cloudGroup.position.set(2.5, -1.5, 0);
    shapesGroup.add(cloudGroup);

    // 3. Coding/API Node Net (Dodecahedron with wireframe wrapper)
    const apiGroup = new THREE.Group();
    const coreGeo = new THREE.DodecahedronGeometry(1.0);
    const coreMesh = new THREE.Mesh(coreGeo, pinkGlassMat);
    const wireMesh = new THREE.Mesh(coreGeo, wireMat);
    wireMesh.scale.setScalar(1.05); // slightly larger wireframe outline
    apiGroup.add(coreMesh);
    apiGroup.add(wireMesh);
    
    apiGroup.position.set(-2.2, -1.8, 0);
    shapesGroup.add(apiGroup);

    // 4. Floating Torus Ring (enterprise connector)
    const ringGeo = new THREE.TorusGeometry(0.9, 0.25, 16, 100);
    const ringMesh = new THREE.Mesh(ringGeo, pinkGlassMat);
    ringMesh.position.set(2.2, 1.6, 0);
    shapesGroup.add(ringMesh);

    // 5. Central abstract sphere (representing a core server portal)
    const corePortalGeo = new THREE.IcosahedronGeometry(1.5, 1);
    const corePortalMesh = new THREE.Mesh(corePortalGeo, wireMat);
    corePortalMesh.position.set(0, 0, -1);
    shapesGroup.add(corePortalMesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xec4899, 1.0); // Pink light
    dirLight2.position.set(-5, -5, 5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x06b6d4, 1.5, 20); // Cyan glow
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);

    // Parallax pointer handler
    function handlePointerMove(e) {
      // Normalize values between -1 and 1
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    }

    window.addEventListener("mousemove", handlePointerMove);

    // Handle container resize
    function resizeScene() {
      if (!container || !renderer || !camera) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      
      renderer.setSize(width, height);
    }
    
    const resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(container);

    // Animation Loop
    let time = 0;
    function animate() {
      time += 0.01;
      
      // Interpolate pointer position for smooth parallax lag
      pointer.x += (pointer.targetX - pointer.x) * 0.1;
      pointer.y += (pointer.targetY - pointer.y) * 0.1;

      // Base rotations for each group
      dbGroup.rotation.y = time * 0.5;
      dbGroup.position.y = 1.5 + Math.sin(time * 1.5) * 0.15; // float animation

      cloudGroup.rotation.y = time * 0.3;
      cloudGroup.position.y = -1.5 + Math.cos(time * 1.2) * 0.12;

      apiGroup.rotation.x = time * 0.4;
      apiGroup.rotation.y = time * 0.6;
      apiGroup.position.y = -1.8 + Math.sin(time * 0.8) * 0.1;

      ringMesh.rotation.x = time * 0.5;
      ringMesh.rotation.z = time * 0.3;
      ringMesh.position.y = 1.6 + Math.cos(time * 1.0) * 0.15;

      corePortalMesh.rotation.y = -time * 0.25;

      // Apply pointer parallax to shapesGroup
      shapesGroup.rotation.y = pointer.x * 0.4;
      shapesGroup.rotation.x = pointer.y * 0.3;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    }

    animate();

    // Clean up
    return {
      destroy: () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("mousemove", handlePointerMove);
        resizeObserver.disconnect();
        blueGlassMat.dispose();
        pinkGlassMat.dispose();
        cyanGlassMat.dispose();
        wireMat.dispose();
        diskGeo.dispose();
        sphereGeo.dispose();
        coreGeo.dispose();
        ringGeo.dispose();
        corePortalGeo.dispose();
        renderer.dispose();
      }
    };

  } catch (error) {
    console.error("Three.js initialization failed", error);
    // Display error message / visual fallback
    container.style.background = "linear-gradient(135deg, rgba(37,99,235,0.05), rgba(236,72,153,0.05))";
    return { destroy: () => {} };
  }
}
