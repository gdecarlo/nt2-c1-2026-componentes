<template>
    <p>{{ descripcion }}</p>
    <button @click="like">Like</button>
</template>

<script setup>

//se importa el metodo para emitir eventos
import { defineEmits } from "vue";
import { useLikesStore } from "./stores/storeLikes";

const likesStore = useLikesStore();

//se crea el evento que se va a emitir, en este caso "eventLike"
const $emitEventLike = defineEmits(["eventLike"]);

defineProps({
    descripcion: {
        type: String,
        required: true,
        default: "No description provided"
    }

});



function like() {
    console.log("Liked!");
    $emitEventLike("eventLike");
    likesStore.incrementarLikes();
}
</script>