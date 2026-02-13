<template>
  <div class="container">
    <h1>Generar Token</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="username">Username:</label>
        <input type="text" id="username" v-model="username" required>
      </div>
      <div class="form-group">
        <label for="password">Password:</label>
        <input type="password" id="password" v-model="password" required>
      </div>
      <div class="form-group">
        <label for="rol">Rol:</label>
        <input type="text" id="rol" v-model="rol" required>
        <button type="submit">Generar Token</button>
      </div>
    </form>
    <div class="token">
      <p placeholder="generando token...">{{ token }}</p>
    </div>
  </div>
</template>
<script>
import { obtenerToken } from "../clients/AuthClient";

export default {
  data() {
    return {
      username: "",
      password: "",
      rol: "",
      token: null
    };
  },
  methods: {
    async handleSubmit() {
      try {
        const token = await obtenerToken(this.username, this.password);
        this.token = token;
      } catch (error) {
        console.error("Error al generar el token:", error);
      }
    }
  }
}
</script>
<style>

.container {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

p {
  margin-top: 20px;
  font-weight: bold;
  background-color: white;
  padding: 10px;
  word-wrap: break-word;
  word-break: break-all;
  overflow-wrap: break-word;
  max-width: 100%;
}

.token {
  margin-top: 20px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f9f9f9;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}

button {
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

</style>