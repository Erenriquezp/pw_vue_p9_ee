<template>
  <div class="about">
    <VehiculoComponent @token-updated="actualizarToken" />
  </div>
  <div>
    <ListarComponente :token="token" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import ListarComponente from '@/components/ListarComponente.vue';
import VehiculoComponent from '@/components/VehiculoComponent.vue';

const token = ref(localStorage.getItem('token') || '');

const actualizarToken = (nuevoToken) => {
  token.value = nuevoToken;
};
</script>

<style>

</style>
