import { useState, useEffect } from 'react';

interface FloatingLogo {
  id: number;
  x: number;
  y: number;
  startTime: number;
}

const FloatingLogoAnimation = () => {
  const [logos, setLogos] = useState<FloatingLogo[]>([]);

  useEffect(() => {
    const spawnLogo = () => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const safeZones = {
        left: viewportWidth * 0.1,
        right: viewportWidth * 0.9,
        top: viewportHeight * 0.15,
        bottom: viewportHeight * 0.85
      };

      const x = Math.random() * (safeZones.right - safeZones.left) + safeZones.left;
      const y = Math.random() * (safeZones.bottom - safeZones.top) + safeZones.top;

      const newLogo: FloatingLogo = {
        id: Date.now() + Math.random(),
        x,
        y,
        startTime: Date.now()
      };

      setLogos(prev => [...prev, newLogo]);

      setTimeout(() => {
        setLogos(prev => prev.filter(logo => logo.id !== newLogo.id));
      }, 2500);
    };

    const minInterval = 6000;
    const maxInterval = 10000;

    spawnLogo();

    const intervalId = setInterval(() => {
      spawnLogo();
    }, minInterval + Math.random() * (maxInterval - minInterval));

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {logos.map((logo) => (
        <div
          key={logo.id}
          className="absolute floating-logo"
          style={{
            left: `${logo.x}px`,
            top: `${logo.y}px`,
            width: '48px',
            height: '48px'
          }}
        >
          <img
            src="/PsykIQ logo 2.png"
            alt=""
            className="w-full h-full object-contain opacity-30"
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingLogoAnimation;
