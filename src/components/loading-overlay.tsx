'use client';

export function LoadingOverlay() {
  return (
    <div className="backdoor-loader">
      <div className="quantum-loader" aria-hidden="false" role="status" aria-label="Loading">
        <div className="quantum-core"></div>
        <div className="quantum-rings"></div>
      </div>
      <div className="loader-text">Unlocking Hidden Jobs...</div>
    </div>
  );
}
