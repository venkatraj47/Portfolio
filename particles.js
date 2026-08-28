// particles.js - Interactive Background Particles Canvas

export function initParticles() {
  const canvas = document.getElementById("particlesCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let animationFrameId;
  let particlesArray = [];
  
  // Mouse interaction state
  const mouse = {
    x: null,
    y: null,
    radius: 120 // Radius of interaction
  };

  // Check accessibility reduced-motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    // If reduced motion is enabled, clean the canvas and stop
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return {
      destroy: () => {}
    };
  }

  // Adjust canvas size
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
  }

  window.addEventListener("resize", resizeCanvas);
  
  // Track pointer movements
  function handlePointerMove(e) {
    mouse.x = e.clientX || (e.touches && e.touches[0].clientX);
    mouse.y = e.clientY || (e.touches && e.touches[0].clientY);
  }

  function handlePointerLeave() {
    mouse.x = null;
    mouse.y = null;
  }

  window.addEventListener("mousemove", handlePointerMove);
  window.addEventListener("mouseleave", handlePointerLeave);
  window.addEventListener("touchstart", handlePointerMove, { passive: true });
  window.addEventListener("touchmove", handlePointerMove, { passive: true });
  window.addEventListener("touchend", handlePointerLeave);

  // Particle Constructor
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
      this.baseSize = size;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    update() {
      // Bounce off screen boundaries
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }

      // Cursor interaction (pull effect)
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          // Gently attract to mouse
          const force = (mouse.radius - distance) / mouse.radius;
          this.x += (dx / distance) * force * 1.5;
          this.y += (dy / distance) * force * 1.5;
          // Scale size up slightly
          this.size = this.baseSize * (1 + force * 1.2);
        } else {
          // Shrink back to base size
          if (this.size > this.baseSize) {
            this.size -= 0.1;
          }
        }
      } else {
        if (this.size > this.baseSize) {
          this.size -= 0.1;
        }
      }

      // Move particle
      this.x += this.directionX;
      this.y += this.directionY;
      
      this.draw();
    }
  }

  // Populate Particle List
  function init() {
    particlesArray = [];
    // Adjust density based on screen size (mobile performance tuning)
    const isMobile = window.innerWidth < 768;
    const numberOfParticles = isMobile ? 35 : 90;
    
    const colors = [
      "rgba(37, 99, 235, 0.25)", // Blue
      "rgba(139, 92, 246, 0.25)", // Purple
      "rgba(236, 72, 153, 0.25)", // Pink
      "rgba(6, 182, 212, 0.2)",  // Cyan
      "rgba(249, 115, 22, 0.15)"  // Orange
    ];

    for (let i = 0; i < numberOfParticles; i++) {
      let size = (Math.random() * 3.5) + 1;
      let x = (Math.random() * (window.innerWidth - size * 2) + size * 2);
      let y = (Math.random() * (window.innerHeight - size * 2) + size * 2);
      // Speed vectors
      let directionX = (Math.random() * 0.4) - 0.2;
      let directionY = (Math.random() * 0.4) - 0.2;
      let color = colors[Math.floor(Math.random() * colors.length)];

      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  // Draw lines connecting close particles
  function connect() {
    let opacityValue = 1;
    const isMobile = window.innerWidth < 768;
    const maxDistance = isMobile ? 85 : 135;

    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < maxDistance) {
          // Fade connection lines out as they get further apart
          opacityValue = 1 - (distance / maxDistance);
          ctx.strokeStyle = `rgba(148, 163, 184, ${opacityValue * 0.18})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connect();
    
    animationFrameId = requestAnimationFrame(animate);
  }

  // Set initial dimensions and kick-off
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
  animate();

  // Cleanup helper
  return {
    destroy: () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("touchstart", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerLeave);
    }
  };
}
