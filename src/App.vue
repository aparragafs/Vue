<template>
  <v-app>
    <v-app-bar app color="indigo" dark>
      <v-app-bar-title>App</v-app-bar-title>

      <v-spacer></v-spacer>

      <v-btn to="/">Inicio</v-btn>
      <v-btn to="/api">API</v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
</script>

<style>

</style>