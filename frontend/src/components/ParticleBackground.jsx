import React, { useEffect, useRef } from 'react';

const ParticleBackground = ({ mood = 'energetic', intensity = 0.5 }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  const moodConfigs = {
    energetic: {
      colors: ['#ff0054', '#ff4081', '#ff6ec7', '#ff9a9e'],
      particleCount: 15,
      speed: 2,
      size: { min: 2, max: 6 }
    },
    chill: {
      colors: ['#667eea', '#764ba2', '#a8edea', '#fed6e3'],
      particleCount: 8,
      speed: 0.5,
      size: { min: 3, max: 8 }
    },
    funny: {
      colors: ['#ffeaa7', '#fab1a0', '#fd79a8', '#fdcb6e'],
      particleCount: 20,
      speed: 1.5,
      size: { min: 1, max: 4 }
    },
    romantic: {
      colors: ['#fd79a8', '#fdcb6e', '#e17055', '#74b9ff'],
      particleCount: 12,
      speed: 1,
      size: { min: 4, max: 10 }
    },
    mysterious: {
      colors: ['#6c5ce7', '#a29bfe', '#2d3436', '#636e72'],
      particleCount: 6,
      speed: 0.8,
      size: { min: 5, max: 12 }
    }
  };

  class Particle {
    constructor(canvas, config) {
      this.canvas = canvas;
      this.config = config;
      this.reset();
      this.life = Math.random();
      this.decay = 0.005 + Math.random() * 0.01;
    }

    reset() {
      this.x = Math.random() * this.canvas.width;
      this.y = this.canvas.height + 20;
      this.vx = (Math.random() - 0.5) * this.config.speed;
      this.vy = -Math.random() * this.config.speed - 1;
      this.size = this.config.size.min + Math.random() * (this.config.size.max - this.config.size.min);
      this.color = this.config.colors[Math.floor(Math.random() * this.config.colors.length)];
      this.life = 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life -= this.decay;

      if (this.life <= 0 || this.y < -20) {
        this.reset();
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = this.life * intensity;
      
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, this.color + '00');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const config = moodConfigs[mood] || moodConfigs.energetic;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < config.particleCount; i++) {
        particlesRef.current.push(new Particle(canvas, config));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach(particle => {
        particle.update();
        particle.draw(ctx);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mood, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-60"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default ParticleBackground;