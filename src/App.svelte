<script>
  import HeaderCard from './components/HeaderCard.svelte';
  import StatsCard from './components/StatsCard.svelte';
  import SearchCard from './components/SearchCard.svelte';
  import EndpointDetail from './components/EndpointDetail.svelte';
  import { generateEndpoints } from './lib/sampleData.js';

  let endpoints = $state(generateEndpoints());
  let selectedEndpoint = $state(null);

  function handleRefresh() {
    endpoints = generateEndpoints();
    selectedEndpoint = null;
  }

  function handleEndpointClick(ep) {
    selectedEndpoint = ep;
  }

  function handleBack() {
    selectedEndpoint = null;
  }
</script>

<main class="dashboard">
  <div class="container">
    {#if selectedEndpoint}
      <EndpointDetail endpoint={selectedEndpoint} onBack={handleBack} />
    {:else}
      <div class="cards">
        <HeaderCard onRefresh={handleRefresh} />
        <StatsCard />
        <SearchCard {endpoints} onEndpointClick={handleEndpointClick} />
      </div>
    {/if}
  </div>
</main>

<style>
  .dashboard {
    min-height: 100vh;
    padding: 2rem 0;
  }

  .container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  .cards {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

</style>
