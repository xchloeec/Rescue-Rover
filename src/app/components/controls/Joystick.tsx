import { useEffect, useRef, useState } from 'react';

interface Props {
  onUpdate: (x: number, y: number, active: boolean) => void;
  disabled?: boolean;
}

export function Joystick({ onUpdate, disabled }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const requestRef = useRef<number>();

  const handleStart = (clientX: number, clientY: number) => {
    if (disabled) return;
    setIsDragging(true);
    updatePosition(clientX, clientY);
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging || disabled) return;
    updatePosition(clientX, clientY);
  };

  const handleEnd = () => {
    setIsDragging(false);
    setPosition({ x: 0, y: 0 });
    onUpdate(0, 0, false);
  };

  const updatePosition = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let x = (clientX - centerX) / (rect.width / 2);
    let y = (clientY - centerY) / (rect.height / 2);

    // Constrain to circle
    const distance = Math.sqrt(x * x + y * y);
    if (distance > 1) {
      x /= distance;
      y /= distance;
    }

    setPosition({ x, y });
  };

  useEffect(() => {
    if (isDragging) {
      const animate = () => {
        onUpdate(position.x, position.y, true);
        requestRef.current = requestAnimationFrame(animate);
      };
      requestRef.current = requestAnimationFrame(animate);
      return () => {
        if (requestRef.current) {
          cancelAnimationFrame(requestRef.current);
        }
      };
    }
  }, [isDragging, position, onUpdate]);

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        className={`relative w-40 h-40 rounded-full bg-slate-800 border-2 ${
          disabled ? 'border-slate-700 opacity-50' : 'border-slate-600'
        }`}
        onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          handleStart(touch.clientX, touch.clientY);
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          handleMove(touch.clientX, touch.clientY);
        }}
        onTouchEnd={handleEnd}
        style={{ touchAction: 'none' }}
      >
        {/* Crosshair */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-px h-full bg-slate-700"></div>
          <div className="absolute w-full h-px bg-slate-700"></div>
        </div>

        {/* Direction indicators */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs text-slate-500">FWD</div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-slate-500">REV</div>
        <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-slate-500">L</div>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-500">R</div>

        {/* Joystick handle */}
        <div
          className={`absolute w-12 h-12 rounded-full ${
            disabled
              ? 'bg-slate-700'
              : isDragging
              ? 'bg-blue-500 shadow-lg shadow-blue-500/50'
              : 'bg-blue-600'
          } border-4 border-slate-900 transition-all pointer-events-none`}
          style={{
            left: `calc(50% + ${position.x * 50}% - 24px)`,
            top: `calc(50% + ${position.y * 50}% - 24px)`,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white"></div>
          </div>
        </div>
      </div>

      {/* Status display */}
      <div className="mt-3 text-xs text-gray-400 font-mono">
        {isDragging ? (
          <div className="flex gap-3">
            <span>X: {position.x.toFixed(2)}</span>
            <span>Y: {position.y.toFixed(2)}</span>
          </div>
        ) : (
          <span>{disabled ? 'Disabled' : 'Ready'}</span>
        )}
      </div>
    </div>
  );
}
