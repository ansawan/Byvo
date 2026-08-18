/* ==========================================================================
   BYVO NODE FIELD CANVAS ENGINE
   Multi-Section Ambient Background Particle System (GPU-light 2D Canvas)
   Glowing Canvas Particle Halos & High-Vibrancy Render Engine for Light/Dark Modes
   ========================================================================== */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let canvasInstances = [];

  class SectionParticle {
    constructor(w, h, baseSpeed) {
      this.reset(w, h, baseSpeed);
    }

    reset(w, h, baseSpeed) {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      const speedMult = baseSpeed || 0.4;
      this.vx = prefersReducedMotion ? 0 : (Math.random() - 0.5) * speedMult;
      this.vy = prefersReducedMotion ? 0 : (Math.random() - 0.5) * speedMult;
      this.radius = Math.random() * 2.2 + 1.4;
    }

    update(w, h) {
      if (prefersReducedMotion) return;

      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;
    }
  }

  class NodeCanvasInstance {
    constructor(canvasEl) {
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.particles = [];
      this.baseSpeed = parseFloat(canvasEl.getAttribute('data-speed')) || 0.4;
      this.baseCount = parseInt(canvasEl.getAttribute('data-count')) || 0;
      this.init();
    }

    init() {
      this.resize();
    }

    resize() {
      const parent = this.canvas.parentElement || document.body;
      this.canvas.width = parent.clientWidth || window.innerWidth;
      this.canvas.height = parent.clientHeight || 500;

      const isMobile = window.innerWidth < 768;
      const count = this.baseCount > 0 ? (isMobile ? Math.floor(this.baseCount / 2) : this.baseCount) : (isMobile ? 25 : 55);

      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push(new SectionParticle(this.canvas.width, this.canvas.height, this.baseSpeed));
      }
    }

    render() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      const isDark = theme === 'dark';

      // Enhanced glowing colors and opacities:
      // Dark Mode: Mint #7FEAD1 with cyan glow halo
      // Light Mode: High-contrast Deep Teal #0E3B34 with rich glowing shadow
      const dotColor = isDark ? 'rgba(127, 234, 209, ' : 'rgba(14, 59, 52, ';
      const glowColor = isDark ? 'rgba(127, 234, 209, 0.9)' : 'rgba(14, 59, 52, 0.75)';
      const dotOpacity = isDark ? 0.85 : 0.92;
      const lineOpacity = isDark ? 0.40 : 0.48;
      const maxDistance = 150;

      // Enable canvas shadow glow
      this.ctx.shadowBlur = isDark ? 12 : 8;
      this.ctx.shadowColor = glowColor;

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.update(this.canvas.width, this.canvas.height);

        // Draw particle dot with glowing halo
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = `${dotColor}${dotOpacity})`;
        this.ctx.fill();

        // Connect nearby particles with glowing lines
        for (let j = i + 1; j < this.particles.length; j++) {
          const p2 = this.particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * lineOpacity;
            this.ctx.beginPath();
            this.ctx.moveTo(p.x, p.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.strokeStyle = `${dotColor}${alpha})`;
            this.ctx.lineWidth = isDark ? 1.1 : 1.25;
            this.ctx.stroke();
          }
        }
      }

      // Reset shadow blur after render to optimize performance
      this.ctx.shadowBlur = 0;
    }
  }

  function initAllCanvases() {
    canvasInstances = [];
    const elements = document.querySelectorAll('.node-field-canvas');
    elements.forEach(el => {
      canvasInstances.push(new NodeCanvasInstance(el));
    });
  }

  let animationFrameId = null;

  function loop() {
    canvasInstances.forEach(inst => inst.render());
    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(loop);
    }
  }

  window.addEventListener('resize', () => {
    canvasInstances.forEach(inst => inst.resize());
    if (prefersReducedMotion) {
      canvasInstances.forEach(inst => inst.render());
    }
  });

  window.onByvoThemeChange = () => {
    canvasInstances.forEach(inst => inst.render());
  };

  document.addEventListener('DOMContentLoaded', () => {
    initAllCanvases();
    loop();
  });
})();
