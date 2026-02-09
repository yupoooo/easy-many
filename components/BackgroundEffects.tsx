import React from 'react';

const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-mesh-gradient"></div>
      <div className="absolute top-[10%] right-[-5%] w-64 h-64 bg-primary/20 rounded-full blur-[60px] animate-float sphere mix-blend-screen"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-72 h-72 bg-accent/15 rounded-full blur-[50px] animate-float-delayed sphere mix-blend-screen"></div>
      <div className="absolute top-[40%] left-[20%] w-32 h-32 bg-purple-500/10 rounded-full blur-[40px] animate-float-slow sphere"></div>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>
    </div>
  );
};

export default BackgroundEffects;