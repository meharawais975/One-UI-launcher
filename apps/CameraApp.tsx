
import React, { useRef, useEffect, useState } from 'react';
import { Camera, RefreshCw, Zap, Image as ImageIcon } from 'lucide-react';

const CameraApp: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasPermission(true);
      } catch (err) {
        console.error("Error accessing camera:", err);
        setHasPermission(false);
      }
    };

    startCamera();
    return () => {
      const stream = videoRef.current?.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  return (
    <div className="h-full bg-black relative flex flex-col">
      {hasPermission === false ? (
        <div className="flex-1 flex items-center justify-center text-white p-8 text-center">
          <div>
            <Camera size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-gray-400">Camera access denied or unavailable. Please enable permissions.</p>
          </div>
        </div>
      ) : (
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="flex-1 object-cover"
        />
      )}

      {/* Camera Controls */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-black/40 backdrop-blur-md flex items-center justify-between px-10">
        <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
            <ImageIcon className="text-white" size={24} />
        </div>

        <button className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-95 transition-transform">
          <div className="w-16 h-16 rounded-full bg-white" />
        </button>

        <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
          <RefreshCw className="text-white" size={24} />
        </button>
      </div>

      <div className="absolute top-6 inset-x-0 flex justify-center space-x-12 text-white/80">
        <Zap size={20} />
        <span className="text-sm font-bold tracking-widest uppercase">Photo</span>
        <span className="text-sm font-medium opacity-40">Video</span>
      </div>
    </div>
  );
};

export default CameraApp;
