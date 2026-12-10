import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const host = document.querySelector(".hero-scene");
const canvas = document.querySelector(".hero-canvas");
const hero = document.querySelector(".hero");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (host && canvas && "WebGLRenderingContext" in window) {
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(0, 0, 5.8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.innerWidth > 700,
      powerPreference: "low-power"
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const rig = new THREE.Group();
    const sculpture = new THREE.Group();
    rig.add(sculpture);
    scene.add(rig);

    const metal = new THREE.MeshPhysicalMaterial({
      color: 0x9bb9df,
      metalness: 0.88,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.12
    });
    const darkMetal = new THREE.MeshPhysicalMaterial({
      color: 0x243b5a,
      metalness: 0.82,
      roughness: 0.27,
      clearcoat: 0.8
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x6c91c2,
      metalness: 0.48,
      roughness: 0.12,
      transmission: 0.16,
      transparent: true,
      opacity: 0.82,
      clearcoat: 1
    });

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.78, 0.205, 180, 24, 2, 3),
      metal
    );
    knot.rotation.set(0.45, 0.12, -0.38);
    sculpture.add(knot);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.49, 2),
      darkMetal
    );
    sculpture.add(core);

    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.012, 8, 180), glass);
    orbitA.rotation.set(1.05, 0.22, 0.36);
    sculpture.add(orbitA);

    const orbitB = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.008, 8, 180), metal);
    orbitB.rotation.set(0.32, 1.14, -0.42);
    sculpture.add(orbitB);

    const orbitC = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.006, 8, 160), glass);
    orbitC.rotation.set(1.42, -0.56, 0.18);
    sculpture.add(orbitC);

    const points = [];
    const count = window.innerWidth < 620 ? 85 : 150;
    for (let i = 0; i < count; i++) {
      const radius = 1.95 + Math.random() * 1.25;
      const angle = Math.random() * Math.PI * 2;
      const vertical = (Math.random() - 0.5) * 2.7;
      points.push(Math.cos(angle) * radius, vertical, Math.sin(angle) * radius);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0x9dbbe3,
        size: window.innerWidth < 620 ? 0.018 : 0.022,
        transparent: true,
        opacity: 0.62,
        sizeAttenuation: true
      })
    );
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0x8299bb, 1.05));
    const keyLight = new THREE.DirectionalLight(0xe3efff, 3.1);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x5c91d8, 24, 12);
    rimLight.position.set(3, -1.5, -2);
    scene.add(rimLight);
    const coolLight = new THREE.PointLight(0xc6dcff, 12, 10);
    coolLight.position.set(-2, -2, 3);
    scene.add(coolLight);

    let width = 0;
    let height = 0;
    let active = true;
    let visible = true;
    let frame = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    function resize() {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      camera.aspect = width / height;
      camera.position.z = width < 480 ? 6.7 : width < 760 ? 6.2 : 5.8;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 620 ? 1.15 : 1.55));
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    }

    function movePointer(event) {
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 0.48;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 0.34;
    }
    window.addEventListener("pointermove", movePointer, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    function render(time = 0) {
      frame = 0;
      if (!active || !visible) return;
      const t = time * 0.00035;
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;
      rig.rotation.y = pointer.x + Math.sin(t) * 0.12;
      rig.rotation.x = pointer.y + Math.cos(t * 0.8) * 0.055;
      sculpture.rotation.z = Math.sin(t * 0.7) * 0.08;
      knot.rotation.y += reduceMotion ? 0 : 0.0018;
      core.rotation.x = t * 0.35;
      core.rotation.y = -t * 0.42;
      orbitA.rotation.z += reduceMotion ? 0 : 0.0007;
      orbitB.rotation.x -= reduceMotion ? 0 : 0.00055;
      orbitC.rotation.y += reduceMotion ? 0 : 0.00045;
      particles.rotation.y = -t * 0.12;
      renderer.render(scene, camera);
      if (!host.classList.contains("is-live")) host.classList.add("is-live");
      if (!reduceMotion) frame = window.requestAnimationFrame(render);
    }

    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible && !reduceMotion && !frame) frame = window.requestAnimationFrame(render);
    }, { threshold: 0.02 });
    observer.observe(hero || host);

    document.addEventListener("visibilitychange", () => {
      active = document.visibilityState === "visible";
      if (active && visible && !reduceMotion && !frame) frame = window.requestAnimationFrame(render);
      if (!active && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    });

    resize();
    if (!reduceMotion) frame = window.requestAnimationFrame(render);
    else renderer.render(scene, camera);
  } catch (error) {
    console.warn("3D hero unavailable; keeping the lightweight fallback.", error);
  }
}
