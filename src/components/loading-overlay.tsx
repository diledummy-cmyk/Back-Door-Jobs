'use client';

export function LoadingOverlay() {
  return (
    <div className="backdoor-loader">
      <div className="loader pulsar" aria-hidden="false" role="status" aria-label="Loading">
          <span className="visually-hidden">Loading…</span>
          <div className="pulsar" aria-hidden="true"></div>
      </div>
      <div className="loader-text">Unlocking Hidden Jobs...</div>
    </div>
  );
}
