import React, { useState, useEffect, useRef } from 'react';

const Smoke = () => {
  const [particles, setParticles] = useState([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const lastPos = useRef({ x: 0, y: 0 });
  const animationFrameId = useRef(null);

  useEffect(() => {
    let particleId = 0;

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const createParticles = () => {
      const dx = mousePos.current.x - lastPos.current.x;
      const dy = mousePos.current.y - lastPos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 2) {
        const particleCount = Math.min(Math.floor(distance / 3), 8);
        
        for (let i = 0; i < particleCount; i++) {
          const t = i / particleCount;
          const x = lastPos.current.x + dx * t;
          const y = lastPos.current.y + dy * t;
          
          const hue = (Date.now() / 20 + particleId * 10) % 360;
          
          // Create multiple tiny particles for liquid effect
          for (let j = 0; j < 3; j++) {
            const newParticle = {
              id: particleId++,
              x: x + (Math.random() - 0.5) * 8,
              y: y + (Math.random() - 0.5) * 8,
              size: Math.random() * 3 + 2,
              hue: hue + Math.random() * 40 - 20,
              velocityX: (Math.random() - 0.5) * 1.5,
              velocityY: (Math.random() - 0.5) * 1.5,
              life: 1,
              decay: 0.015 + Math.random() * 0.01,
              blur: Math.random() * 2 + 1
            };
            
            setParticles(prev => [...prev, newParticle].slice(-200));
          }
        }
        
        lastPos.current = { ...mousePos.current };
      }

      animationFrameId.current = requestAnimationFrame(createParticles);
    };

    window.addEventListener('mousemove', handleMouseMove);
    createParticles();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  // Update particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({
            ...p,
            x: p.x + p.velocityX,
            y: p.y + p.velocityY,
            velocityY: p.velocityY + 0.08,
            life: p.life - p.decay,
            size: p.size + 0.08
          }))
          .filter(p => p.life > 0)
      );
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Cursor glow - soft rainbow aura */}
      <div
        className="absolute rounded-full transition-transform duration-75 ease-out"
        style={{
          left: mousePos.current.x - 20,
          top: mousePos.current.y - 20,
          width: '40px',
          height: '40px',
          background: `radial-gradient(circle, 
            hsla(${(Date.now() / 30) % 360}, 100%, 70%, 0.6) 0%, 
            hsla(${((Date.now() / 30) + 60) % 360}, 100%, 70%, 0.3) 40%, 
            transparent 70%)`,
          filter: 'blur(15px)',
        }}
      />
      
      {/* Liquid particles */}
      {particles.map((particle) => {
        const opacity = particle.life;
        const scale = 1 + (1 - particle.life) * 2;
        
        return (
          <div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: particle.x - particle.size / 2,
              top: particle.y - particle.size / 2,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `radial-gradient(circle, 
                hsla(${particle.hue}, 100%, 65%, ${opacity * 0.9}) 0%, 
                hsla(${particle.hue + 30}, 100%, 70%, ${opacity * 0.6}) 50%, 
                hsla(${particle.hue + 60}, 100%, 75%, ${opacity * 0.3}) 100%)`,
              opacity: opacity,
              transform: `scale(${scale})`,
              filter: `blur(${particle.blur}px)`,
              boxShadow: `0 0 ${particle.size * 2}px hsla(${particle.hue}, 100%, 70%, ${opacity * 0.5})`,
              mixBlendMode: 'screen'
            }}
          />
        );
      })}

      <style >{`
        @keyframes rainbow {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Smoke;