<script setup lang="ts">
import {ref} from 'vue'
import axios from 'axios'

interface HelloResponse {
  message: string;
  timestamp: string;
}

const serverRes = ref<HelloResponse | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);

const fetchHello = async () => {
  loading.value = true;
  error.value = null;
  try {
    const response = await axios.get<HelloResponse>('/api/hello');
    serverRes.value = response.data;
  } catch (err) {
    error.value = 'Error while fetching hello';
    console.error(err);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <main style="font-family: sans-serif; max-width: 800px; margin: 40px auto; text-align: center;">
    <h1>Sklep "Szachownica"</h1>
    <p>Frontend works properly!</p>

    <button
        @click="fetchHello()"
        :disabled="loading"
        style="padding: 10px 20px; font-size: 16px; cursor: pointer;"
    >
      {{ loading ? 'Loading...' : 'Get JSON from server!' }}
    </button>

    <div v-if="serverRes" style="margin-top: 20px; padding: 15px; text-align: left; border-radius: 8px;">
      <p>Server JSON response:</p>
      <pre>{{ JSON.stringify(serverRes, null, 2) }}</pre>
    </div>

    <p v-if="error" style="color: red">{{ error }}</p>
  </main>
</template>
