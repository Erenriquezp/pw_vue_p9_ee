<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="wrapper">

      <nav>
        <RouterLink to="/">Generar</RouterLink>
        <RouterLink to="/vehiculo">Vehiculo</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>

header {
  background-color: #fcefef;
  color: white;
  padding: 10px 0;
  margin-bottom: 40px;
}

nav {
  display: flex;
  justify-content: center;
  gap: 20px;
}

nav a {
  color: #333;
  text-decoration: none;
  font-size: 18px;
}
</style>
