<script>
  import EndpointCard from './EndpointCard.svelte';
  import { generateEndpoints } from '../lib/sampleData.js';

  let { endpoints, onEndpointClick } = $props();

  let searchQuery = $state('');
  let appliedQuery = $state('');
  let filteredEndpoints = $derived(
    appliedQuery.trim()
      ? endpoints.filter(
          (ep) =>
            ep.endpoint.toLowerCase().includes(appliedQuery.toLowerCase()) ||
            ep.method.toLowerCase().includes(appliedQuery.toLowerCase())
        )
      : endpoints
  );

  function applySearch() {
    appliedQuery = searchQuery;
  }
</script>

<div class="card search-card">
  <div class="search-bar">
    <input
      type="text"
      placeholder="Search the endpoints"
      bind:value={searchQuery}
      class="search-input"
      onkeydown={(e) => e.key === 'Enter' && applySearch()}
    />
    <button class="apply-btn" onclick={applySearch}>Apply</button>
  </div>

  <div class="endpoints-grid">
    {#each filteredEndpoints as endpoint (endpoint.id)}
      <EndpointCard {endpoint} onSelect={() => onEndpointClick(endpoint)} />
    {/each}
  </div>
</div>

<style>
  .search-card {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .search-bar {
    display: flex;
    align-items: center;
    background: var(--bg-card-hover);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
  }

  .search-input {
    flex: 1;
    padding: 14px 18px;
    background: transparent;
    color: var(--text-primary);
    border: none;
    font-size: 0.95rem;
  }

  .search-input::placeholder {
    color: var(--text-secondary);
  }

  .apply-btn {
    padding: 14px 24px;
    background: var(--accent);
    color: var(--bg-dark);
    font-weight: 600;
    font-size: 0.9rem;
    transition: background 0.2s;
  }

  .apply-btn:hover {
    background: var(--accent-hover);
  }

  .endpoints-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
  }
</style>
