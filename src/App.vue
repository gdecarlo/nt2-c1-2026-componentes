<script setup>
import AppLike from "./AppLike.vue";
import { ref } from "vue";
import { useLikesStore } from "./stores/storeLikes";
import { useAuthStore } from "./stores/storeAuth";
import AppHeader from "./AppHeader.vue";

const likesStore = useLikesStore();
const authStore = useAuthStore();
const contadorDeLikes = ref(0);

function manejaEventLike() {
    console.log("Evento Like recibido en App.vue");
    contadorDeLikes.value++;
}



</script>

<template>
  <h1>Esto es parte de app.vue</h1>
  <AppHeader />
  <button @click="authStore.login">login</button>
  <p>Likes desde Padre: {{ contadorDeLikes }}</p>
  <p>Likes desde Store: {{ likesStore.contadorDeLikes }}</p>
    <AppLike descripcion="Primer botón" @eventLike="manejaEventLike"/>
    <AppLike descripcion="Segundo botón" />
   

</template>

<style scoped></style>
