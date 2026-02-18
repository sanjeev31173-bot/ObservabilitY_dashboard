<script>
  let { endpoint, onBack } = $props();

  function getStatusColor(status) {
    if (status >= 200 && status < 300) return 'var(--success)';
    if (status >= 400 && status < 500) return 'var(--warning)';
    return 'var(--error)';
  }
</script>

<div class="detail-page">
  <button class="back-btn" onclick={onBack}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M19 12H5M12 19l-7-7 7-7"/>
    </svg>
    Back to Dashboard
  </button>

  <div class="card detail-card">
    <h1 class="detail-endpoint">{endpoint.endpoint}</h1>
    <div class="detail-grid">
      <div class="detail-item">
        <span class="detail-label">Method</span>
        <span class="detail-value method">{endpoint.method}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Status</span>
        <span class="detail-value" style="color: {getStatusColor(endpoint.status)}">{endpoint.status}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Total Time</span>
        <span class="detail-value">{endpoint.totalTime}ms</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">P99</span>
        <span class="detail-value">{endpoint.p99}ms</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Network Calls</span>
        <span class="detail-value">{endpoint.networkCalls}</span>
      </div>
    </div>
  </div>
</div>

<style>
  .detail-page {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .back-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    background: transparent;
    color: var(--text-secondary);
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 0.9rem;
    transition: all 0.2s;
  }

  .back-btn:hover {
    color: var(--accent);
    border-color: var(--accent);
  }

  .detail-card {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .detail-endpoint {
    font-family: var(--font-mono);
    font-size: 1.35rem;
    color: var(--accent);
    word-break: break-all;
  }

  .detail-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 1.25rem;
  }

  .detail-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .detail-label {
    font-size: 0.8rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .detail-value {
    font-size: 1.1rem;
    font-weight: 600;
    font-family: var(--font-mono);
  }

  .detail-value.method {
    color: var(--text-primary);
  }
</style>
