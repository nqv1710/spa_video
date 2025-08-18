<template>
  <div class="max-w-sm mx-auto">
    <h1 class="text-xl font-semibold mb-4">Login</h1>

    <div v-if="status" class="mb-3 text-green-600">{{ status }}</div>

    <form @submit.prevent="submit">
      <div class="mb-3">
        <label for="email" class="block text-sm mb-1">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="w-full border rounded px-3 py-2"
          autocomplete="username"
          required
        />
        <p v-if="errors.email" class="text-sm text-red-600 mt-1">{{ errors.email }}</p>
      </div>

      <div class="mb-3">
        <label for="password" class="block text-sm mb-1">Password</label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          class="w-full border rounded px-3 py-2"
          autocomplete="current-password"
          required
        />
        <p v-if="errors.password" class="text-sm text-red-600 mt-1">{{ errors.password }}</p>
      </div>

      <label class="flex items-center gap-2 mb-4">
        <input type="checkbox" v-model="form.remember" />
        <span class="text-sm">Remember me</span>
      </label>

      <button
        type="submit"
        :disabled="processing"
        class="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
      >
        {{ processing ? 'Logging in...' : 'Log in' }}
      </button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      form: {
        email: '',
        password: '',
        remember: false,
      },
      processing: false,
      errors: {},
      status: '',
    };
  },
  methods: {
    async submit() {
      this.processing = true;
      this.errors = {};
      this.status = '';
      try {
        // 1) Get CSRF cookie from Sanctum
        await window.axios.get('/sanctum/csrf-cookie');
        // 2) Post credentials to Breeze login endpoint
        await window.axios.post('/login', {
          email: this.form.email,
          password: this.form.password,
          remember: this.form.remember,
        });
        // 3) Redirect to Home
        window.location.hash = '#/';
      } catch (error) {
        if (error.response) {
          const { status, data } = error.response;
          if (status === 422 && data?.errors) {
            this.errors = data.errors;
          } else if (status === 401) {
            this.status = 'Invalid credentials';
          } else {
            this.status = 'Login failed';
          }
        } else {
          this.status = 'Network error';
        }
      } finally {
        this.processing = false;
      }
    },
  },
};
</script>
