import { useEffect, useRef } from 'react';

const ThreeBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    interface Shape {
      x: number;
      y: number;
      z: number;
      size: number;
      speedX: number;
      speedY: number;
      speedZ: number;
      rotation: number;
      rotationSpeed: number;
      type: 'circle' | 'triangle' | 'square';
      hue: number;
    }

    const shapes: Shape[] = [];
    const numShapes = 30;

    for (let i = 0; i < numShapes; i++) {
      shapes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 1000,
        size: Math.random() * 40 + 20,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        speedZ: Math.random() * 2 + 1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type: ['circle', 'triangle', 'square'][Math.floor(Math.random() * 3)] as Shape['type'],
        hue: Math.random() * 60 + 210,
      });
    }

    const drawShape = (shape: Shape) => {
      if (!ctx) return;

      const scale = 1000 / (1000 - shape.z);
      const x = shape.x * scale + (width / 2) * (1 - scale);
      const y = shape.y * scale + (height / 2) * (1 - scale);
      const size = shape.size * scale;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(shape.rotation);

      const opacity = Math.max(0.2, Math.min(0.8, shape.z / 1000));
      const lightness = 50 + (shape.z / 1000) * 20;

      ctx.strokeStyle = `hsla(${shape.hue}, 70%, ${lightness}%, ${opacity})`;
      ctx.fillStyle = `hsla(${shape.hue}, 70%, ${lightness}%, ${opacity * 0.3})`;
      ctx.lineWidth = 2;

      ctx.beginPath();
      if (shape.type === 'circle') {
        ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
      } else if (shape.type === 'triangle') {
        ctx.moveTo(0, -size / 2);
        ctx.lineTo(size / 2, size / 2);
        ctx.lineTo(-size / 2, size / 2);
        ctx.closePath();
      } else {
        ctx.rect(-size / 2, -size / 2, size, size);
      }
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    const animate = () => {
      if (!ctx) return;

      ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue('--bg-color')
        .trim() || 'rgba(249, 250, 251, 0.8)';
      ctx.fillRect(0, 0, width, height);

      shapes.forEach((shape) => {
        shape.x += shape.speedX;
        shape.y += shape.speedY;
        shape.z -= shape.speedZ;
        shape.rotation += shape.rotationSpeed;

        if (shape.z < 0) {
          shape.z = 1000;
          shape.x = Math.random() * width;
          shape.y = Math.random() * height;
        }

        if (shape.x < -100) shape.x = width + 100;
        if (shape.x > width + 100) shape.x = -100;
        if (shape.y < -100) shape.y = height + 100;
        if (shape.y > height + 100) shape.y = -100;

        drawShape(shape);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: 'transparent' }}
    />
  );
};

export default ThreeBackground;
