<script>

    let { form } = $props();
</script>

<h1>Register User</h1>

<form method="POST">
    <label>
        Username
        <input name="username" required />
    </label>
    <label>
        Password
        <input name="password" type="password" required/>
    </label>

    <button> Register</button>
</form>

 {#if form}
    <p class="error"> {form.message}</p>
 {/if}