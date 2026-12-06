<script>
 
  let { data } = $props();


  let names = $state('');
  let speciesType = $state('');
  let gender = $state('');
  let listError = $state('');
  let loading = $state(false);

  
  async function generateNames() {
    loading = true;
    listError = '';

    try {
      const params = new URLSearchParams({ species: speciesType });

      const response = await fetch(`/api/names?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch names');
      }

      const result = await response.json();
      names = result.names;


    }
    catch (error) {
      listError = error.message;
    } finally {
      loading = false;
    }
  }
</script>

<main>
<h1>Generate Names</h1>

<!-- Click Button To Generate Names -->
<div class="input-container">

   <label for="speciesType">Species Type:</label>
   <select id="speciesType" bind:value={speciesType}>
     <option value="" disabled>Select a species</option>
     <option value="">All</option>
     <option value="Human">Human</option>
     <option value="Elf">Elf</option>
     <option value="Dwarf">Dwarf</option>
     <option value="Dragonborn">Dragonborn</option>
   </select>
 <button class="generate-button" onclick={() => generateNames()}>
  {loading ? 'Generating...' : 'Generate Names'}
 </button>
</div>

{#if listError}
  <p style="color: red;">{listError}</p>
{/if}

<!-- Display Generated Names -->
  <div class="container"> 
<ul>
  {#each names as name }
    <li class="name-card">
      <div>
        <h3>{name.name}</h3>
        <p>Species Type: {name.speciesType}</p>
        <p>Gender: {name.gender}</p>
      </div>
    </li>
  {/each}
</ul>
  </div>
</main>
