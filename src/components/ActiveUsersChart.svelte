<script>
  import { generateActiveUsersData } from '../lib/sampleData.js';

  let { resolution = 'hr' } = $props();
  let chartData = $derived(generateActiveUsersData(resolution));
  let hoveredIndex = $state(-1);

  let maxVal = $derived(Math.max(...chartData.data, 1));
  let points = $derived(
    chartData.data
      .map((v, i) => {
        const x = (i / (chartData.data.length - 1 || 1)) * 100;
        const y = 100 - (v / maxVal) * 90;
        return `${x},${y}`;
      })
      .join(' ')
  );
</script>

<div class="chart-container">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="chart-svg">
    <defs>
      <linearGradient id="lineGrad" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="rgba(88, 166, 255, 0.2)" />
        <stop offset="100%" stop-color="rgba(88, 166, 255, 0)" />
      </linearGradient>
    </defs>
    <polyline
      fill="url(#lineGrad)"
      stroke="#58a6ff"
      stroke-width="0.5"
      points={points}
      class="line"
    />
    {#each chartData.data as val, i}
      {@const x = (i / (chartData.data.length - 1 || 1)) * 100}
      {@const y = 100 - (val / maxVal) * 90}
      <g
        class="point"
        role="img"
        aria-label="Data point: {chartData.labels[i]}, {val} users"
        transform="translate({x}, {y})"
        onmouseenter={() => (hoveredIndex = i)}
        onmouseleave={() => (hoveredIndex = -1)}
      >
        <circle r="2" fill="#58a6ff" />
        {#if hoveredIndex === i}
          <g class="tooltip" transform="translate(0, -6)">
            <rect x="-8" y="-5" width="24" height="10" rx="2" fill="#161b22" stroke="#30363d" />
            <text x="0" y="2" text-anchor="middle" fill="#e6edf3" font-size="3">{val}</text>
          </g>
        {/if}
      </g>
    {/each}
  </svg>
  <div class="x-labels">
    {#each chartData.labels as label, i}
      <span class="x-label" style="flex: 1; text-align: center;">{label}</span>
    {/each}
  </div>
</div>

<style>
  .chart-container {
    height: 280px;
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .chart-svg {
    flex: 1;
    width: 100%;
    min-height: 200px;
  }

  .point {
    position: absolute;
    cursor: pointer;
  }

  .tooltip text {
    font-family: var(--font-mono);
    font-size: 11px;
  }

  .x-labels {
    display: flex;
    gap: 4px;
    padding-top: 8px;
    font-size: 0.75rem;
    color: var(--text-secondary);
    overflow-x: auto;
  }

  .x-label {
    flex-shrink: 0;
    min-width: 40px;
  }
</style>
