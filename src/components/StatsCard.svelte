<script>
  import ActiveUsersChart from './ActiveUsersChart.svelte';

  let resolution = $state('hr');
  const options = [
    { value: 'hr', label: 'hr' },
    { value: '1day', label: '1day' },
    { value: '1week', label: '1week' },
    { value: '1month', label: '1month' }
  ];
</script>

<div class="card stats-card">
  <div class="stats-header">
    <h2 class="stats-title">Statistical View of Active User</h2>
    <select bind:value={resolution} class="resolution-select">
      {#each options as opt}
        <option value={opt.value}>{opt.label}</option>
      {/each}
    </select>
  </div>
  <div class="chart-wrapper">
    <ActiveUsersChart resolution={resolution} />
  </div>
</div>

<style>
  .stats-card {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .stats-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .stats-title {
    font-size: 1.15rem;
    font-weight: 600;
  }

  .resolution-select {
    padding: 8px 14px;
    background: var(--bg-card-hover);
    color: var(--text-primary);
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 0.9rem;
    cursor: pointer;
    font-family: var(--font-mono);
  }

  .resolution-select:hover,
  .resolution-select:focus {
    border-color: var(--accent);
  }

  .chart-wrapper {
    min-height: 280px;
  }
</style>
