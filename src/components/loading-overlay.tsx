'use client';

export function LoadingOverlay() {
  return (
    <div className="backdoor-loader">
      <div className="relative flex justify-center items-center">
          <div className="hex-ring">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="center-dot"></div>
      </div>
      <div className="loader-text">Unlocking Hidden Jobs...</div>
    </div>
  );
}
