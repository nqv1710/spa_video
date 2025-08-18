<template>
  <div>
    <h1>Home</h1>
    <p>Welcome to the home page.</p>
    <div class="mt-4">
      <button @click="logout" class="px-3 py-1 bg-gray-200 rounded">Logout</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  methods: {
    async logout() {
      try {
        await window.axios.post('/logout');
        window.location.hash = '#/login';
      } catch (e) {
        console.error(e);
        alert('Logout failed');
      }
    },
  },
};
</script>
