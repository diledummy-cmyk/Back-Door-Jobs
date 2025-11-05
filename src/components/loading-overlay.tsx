'use client';

export function LoadingOverlay() {
  return (
    <div className="backdoor-loader">
      <div className="loader-container" aria-hidden="false" role="status" aria-label="Loading">
        <div className="pulsar" aria-hidden="true"></div>
        <div className="dots" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div className="loader-text">Unlocking Hidden Jobs...</div>
    </div>
  );
}
