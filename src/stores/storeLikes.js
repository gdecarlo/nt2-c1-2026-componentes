import { defineStore } from "pinia";
import { ref } from "vue";

 export const useLikesStore = defineStore("likes", ()=>{
    const contadorDeLikes = ref(0);

    function incrementarLikes() {
        contadorDeLikes.value++;
    }
    return { contadorDeLikes, incrementarLikes };
 })
  