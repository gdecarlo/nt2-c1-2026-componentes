<template>
    <p>Header {{ authStore.isAuthenticated ? 'Logout' : 'Login' }}</p>
</template>

<script setup>
import { useAuthStore } from "./stores/storeAuth";

const authStore = useAuthStore();
</script>

<style>

</style>