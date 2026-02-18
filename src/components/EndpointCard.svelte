<script>
  let { endpoint, onSelect } = $props();

  function getStatusColor(status) {
    if (status >= 200 && status < 300) return 'var(--success)';
    if (status >= 400 && status < 500) return 'var(--warning)';
    return 'var(--error)';
  }
</script>

<button class="endpoint-card" onclick={onSelect}>
  <div class="endpoint-path">{endpoint.endpoint}</div>
  <div class="endpoint-meta">
    <span class="meta-item method">{endpoint.method}</span>
    <span class="meta-item status" style="color: {getStatusColor(endpoint.status)}">{endpoint.status}</span>
    <span class="meta-item">{(endpoint.totalTime)}ms</span>
  </div>
</button>

<style>
  .endpoint-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 1rem 1.25rem;
    background: var(--bg-card-hover);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    color: inherit;
    text-align: left;
    transition: all 0.2s;
    width: 100%;
  }

  .endpoint-card:hover {
    background: var(--bg-card);
    border-color: var(--accent);
    transform: translateY(-2px);
  }

  .endpoint-path {
    font-family: var(--font-mono);
    font-size: 0.9rem;
    color: var(--accent);
    word-break: break-all;
  }

  .endpoint-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 0.8rem;
    color: var(--text-secondary);
  }

  .meta-item.method {
    font-weight: 600;
    color: var(--text-primary);
  }
</style>
