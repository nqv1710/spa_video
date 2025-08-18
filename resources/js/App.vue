<template>
  <div class="min-h-screen p-4">
    <header class="mb-4 flex gap-4">
      <a href="#/">Home</a>
      <a href="#/login">Login</a>
    </header>
    <router-view />
  </div>
  
</template>

<script>
export default {
  name: 'App',
};
</script>
