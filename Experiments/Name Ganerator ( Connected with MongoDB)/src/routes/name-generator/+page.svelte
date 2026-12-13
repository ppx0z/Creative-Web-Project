<script>
  let { data } = $props();

  let listError = $state("");
  let loading = $state(false);
  let submitting = $state(false);
  let submitError = $state("");

  //for name generator
  let names = $state("");
  let speciesType = $state("");
  let gender = $state("");

  //for character info

  let charName = $state("");
  let charSpecies = $state("");
  let charGender = $state("");
  let charBackstory = $state("");

  let charInfo = $state([data.charInfo]);

  async function generateNames() {
    loading = true;
    listError = "";

    try {
      const params = new URLSearchParams({ species: speciesType });

      const response = await fetch(`/api/names?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch names");
      }

      const result = await response.json();
      names = result.names;
    } catch (error) {
      listError = error.message;
    } finally {
      loading = false;
    }
  }

  async function handleSubmit(event) {
    event.preventDefault(); //stops the browser reloading the page
    submitting = true;
    submitError = "";

    try {
      const res = await fetch("/api/characters", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify ({charName, charSpecies, charGender, charBackstory})
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
      
      const newChar = await res.json();
      charInfo.push(newChar);

        charName = "";
        charSpecies =  "";
        charGender = "";
        charBackstory = "";
    } catch (err) {
        submitError = "Could not add that character. Is the API running?"
        console.error(err);
    } finally {
      submitting = false;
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
      {loading ? "Generating..." : "Generate Names"}
    </button>
  </div>

  {#if listError}
    <p style="color: red;">{listError}</p>
  {/if}

  <!-- Display Generated Names -->
  <div class="container">
    <ul>
      {#each names as name}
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

  <!--Form To Add Characters-->
  <form onsubmit={handleSubmit}>
    <label>
      Name:
      <input type="text" bind:value={charName} required />
    </label>
    <label>
      Species Type
      <select id="charSpecies" bind:value={charSpecies}>
        <option value="" disabled>Select a species</option>
        <option value="">All</option>
        <option value="Human">Human</option>
        <option value="Elf">Elf</option>
        <option value="Dwarf">Dwarf</option>
        <option value="Dragonborn">Dragonborn</option>
      </select>
    </label>

    <label>
      Gender
      <select id="charGender" bind:value={charGender}>
        <option value="" disabled>Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
    </label>

    <label>
      Backstory
      <input type="text" bind:value={charBackstory} required />
    </label>

    <button type="submit" disabled={submitting}> {submitting ? "Adding..." : "Add Character" }</button>
  </form>
</main>
