'use client';

export function LoadingOverlay() {
  return (
    <div className="backdoor-loader">
      <div className="cyber-loader" aria-hidden="false" role="status" aria-label="Loading">
        <div className="cyber-core"></div>
        <div className="cyber-ring cyber-ring--1"></div>
        <div className="cyber-ring cyber-ring--2"></div>
        <div className="cyber-ring cyber-ring--3"></div>
        <div className="cyber-particles">
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
          <div className="cyber-particle"></div>
        </div>
      </div>
      <div className="loader-text font-bold text-xl">Discovering Pakistan's Hidden Opportunities...</div>
    </div>
  );
}
