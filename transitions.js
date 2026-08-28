// transitions.js - Handles high-performance GSAP transitions between sections
import { gsap } from 'gsap';
import confetti from 'canvas-confetti';

export function runTransition(currentSec, targetSec, style, onComplete) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Access required DOM overlays
  const wavePath = document.getElementById("wavePath");
  const panels = document.querySelectorAll(".t-panel");
  const transitionParticlesCanvas = document.getElementById("transitionParticlesCanvas");
  const circularMask = document.querySelector(".circular-mask-overlay");
  const radialExpansion = document.querySelector(".radial-expansion-overlay");

  // Fallback to simple fade for accessibility
  if (prefersReducedMotion || !currentSec || !targetSec) {
    fadeTransition(currentSec, targetSec, onComplete);
    return;
  }

  // Route to specific transition styles
  switch (style) {
    case "liquid-wave": // Home -> About
      liquidWaveTransition(currentSec, targetSec, wavePath, onComplete);
      break;

    case "vertical-panels": // About -> Experience
      verticalPanelsTransition(currentSec, targetSec, panels, onComplete);
      break;

    case "3d-cube": // Experience -> Projects
      cube3dTransition(currentSec, targetSec, onComplete);
      break;

    case "particle-dispersion": // Projects -> Skills
      particleDispersionTransition(currentSec, targetSec, transitionParticlesCanvas, onComplete);
      break;

    case "circular-mask": // Skills -> Certifications
      circularMaskTransition(currentSec, targetSec, circularMask, onComplete);
      break;

    case "radial-light": // Certifications -> Contact
      radialLightTransition(currentSec, targetSec, radialExpansion, onComplete);
      break;

    default:
      fadeTransition(currentSec, targetSec, onComplete);
      break;
  }
}

// 1. LIQUID WAVE TRANSITION (SVG Path Morph Sweep)
function liquidWaveTransition(currentSec, targetSec, path, onComplete) {
  if (!path) return fadeTransition(currentSec, targetSec, onComplete);

  const wave = { y: 100, cpY: 120 };
  const parentSvg = path.parentElement;
  
  parentSvg.style.pointerEvents = "auto";
  gsap.killTweensOf(wave);
  
  // Sweep Wave Up (covering screen)
  gsap.to(wave, {
    y: 0,
    cpY: -20,
    duration: 0.7,
    ease: "power2.in",
    onUpdate: () => {
      path.setAttribute("d", `M 0 100 L 0 ${wave.y} Q 50 ${wave.cpY} 100 ${wave.y} L 100 100 Z`);
    },
    onComplete: () => {
      // Midpoint: Swap section visibility
      switchSections(currentSec, targetSec);
      
      // Sweep Wave Up and Out (uncovering screen)
      gsap.to(wave, {
        y: -120,
        cpY: -140,
        duration: 0.6,
        ease: "power2.out",
        onUpdate: () => {
          path.setAttribute("d", `M 0 0 L 0 0 Q 50 ${wave.cpY} 100 0 L 100 ${wave.y + 120} L 0 ${wave.y + 120} Z`);
        },
        onComplete: () => {
          // Reset attributes and disable interaction
          path.setAttribute("d", "M 0 100 L 0 100 Q 50 100 100 100 L 100 100 Z");
          parentSvg.style.pointerEvents = "none";
          if (onComplete) onComplete();
        }
      });
    }
  });
}

// 2. VERTICAL PANELS TRANSITION (Staggered Panels sweep)
function verticalPanelsTransition(currentSec, targetSec, panels, onComplete) {
  if (!panels || panels.length === 0) return fadeTransition(currentSec, targetSec, onComplete);

  const tl = gsap.timeline({
    onComplete: () => {
      if (onComplete) onComplete();
    }
  });

  // Stagger panels sliding in
  tl.to(panels, {
    scaleX: 1,
    transformOrigin: "left",
    duration: 0.4,
    stagger: 0.08,
    ease: "power2.inOut"
  });

  // Swap visible content mid-timeline
  tl.add(() => {
    switchSections(currentSec, targetSec);
  });

  // Stagger panels sliding out
  tl.to(panels, {
    scaleX: 0,
    transformOrigin: "right",
    duration: 0.4,
    stagger: 0.08,
    ease: "power2.inOut"
  });
}

// 3. 3D CUBE TRANSITION (Transforming section nodes directly)
function cube3dTransition(currentSec, targetSec, onComplete) {
  // Ensure starting position styles
  gsap.set([currentSec, targetSec], { 
    transformOrigin: "50% 50% -250px",
    backfaceVisibility: "hidden"
  });
  
  // Prepare target section in background (hidden initially but active)
  targetSec.classList.add("active");
  gsap.set(targetSec, { rotationY: 90, z: -250, opacity: 0 });

  const tl = gsap.timeline({
    onComplete: () => {
      // Deactivate current section
      currentSec.classList.remove("active");
      // Reset rotation styles to keep scroll functional
      gsap.set([currentSec, targetSec], { rotationY: 0, z: 0, clearProps: "transform,transformOrigin" });
      if (onComplete) onComplete();
    }
  });

  // Rotate cube
  tl.to(currentSec, {
    rotationY: -90,
    z: -250,
    opacity: 0,
    duration: 0.8,
    ease: "power3.inOut"
  }, 0);

  tl.to(targetSec, {
    rotationY: 0,
    z: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power3.inOut"
  }, 0);
}

// 4. PARTICLE DISPERSION & RECONSTRUCTION
function particleDispersionTransition(currentSec, targetSec, canvas, onComplete) {
  if (!canvas) return fadeTransition(currentSec, targetSec, onComplete);

  canvas.style.display = "block";
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = 80;
  
  // Generate random explosion nodes
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 25,
      vy: (Math.random() - 0.5) * 25,
      size: Math.random() * 8 + 4,
      color: `hsl(${Math.random() * 360}, 80%, 60%)`,
      alpha: 1
    });
  }

  let startTime = null;
  let isSwapped = false;

  function draw(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = (timestamp - startTime) / 1000; // in seconds

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Render particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha = Math.max(0, 1 - progress * 1.1);
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Swap pages halfway
    if (progress >= 0.4 && !isSwapped) {
      switchSections(currentSec, targetSec);
      isSwapped = true;
    }

    if (progress < 0.9) {
      requestAnimationFrame(draw);
    } else {
      canvas.style.display = "none";
      if (onComplete) onComplete();
    }
  }

  requestAnimationFrame(draw);
}

// 5. CIRCULAR MASK REVEAL
function circularMaskTransition(currentSec, targetSec, mask, onComplete) {
  if (!mask) return fadeTransition(currentSec, targetSec, onComplete);

  gsap.killTweensOf(mask);
  
  // Expand circular clip-path from center
  gsap.fromTo(mask, 
    { clipPath: "circle(0% at 50% 50%)" },
    {
      clipPath: "circle(150% at 50% 50%)",
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: () => {
        switchSections(currentSec, targetSec);
        
        // Shrink/fade away mask
        gsap.to(mask, {
          clipPath: "circle(0% at 50% 50%)",
          duration: 0.5,
          ease: "power2.inOut",
          onComplete: () => {
            if (onComplete) onComplete();
          }
        });
      }
    }
  );
}

// 6. RADIAL LIGHT EXPANSION
function radialLightTransition(currentSec, targetSec, overlay, onComplete) {
  if (!overlay) return fadeTransition(currentSec, targetSec, onComplete);

  gsap.killTweensOf(overlay);

  gsap.timeline({
    onComplete: () => {
      if (onComplete) onComplete();
    }
  })
  .to(overlay, {
    opacity: 1,
    duration: 0.5,
    ease: "power1.in"
  })
  .add(() => {
    switchSections(currentSec, targetSec);
  })
  .to(overlay, {
    opacity: 0,
    duration: 0.5,
    ease: "power1.out"
  });
}

// DEFAULT SMOOTH FADE TRANSITION
function fadeTransition(currentSec, targetSec, onComplete) {
  if (!currentSec || !targetSec) {
    if (onComplete) onComplete();
    return;
  }

  gsap.timeline({
    onComplete: () => {
      if (onComplete) onComplete();
    }
  })
  .to(currentSec, {
    opacity: 0,
    duration: 0.35,
    ease: "power2.out"
  })
  .add(() => {
    switchSections(currentSec, targetSec);
    gsap.set(targetSec, { opacity: 0 });
  })
  .to(targetSec, {
    opacity: 1,
    duration: 0.35,
    ease: "power2.in"
  });
}

// Helper to toggle active classes
function switchSections(currentSec, targetSec) {
  if (currentSec) {
    currentSec.classList.remove("active");
    currentSec.blur();
  }
  if (targetSec) {
    targetSec.classList.add("active");
    // Scroll active section back to top
    targetSec.scrollTop = 0;
  }
}

// Trigger celebratory confetti on contact form success
export function triggerCelebration() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#2563eb', '#8b5cf6', '#ec4899', '#f97316', '#06b6d4']
  });
}
