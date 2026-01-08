<template>
  <div id="mainSection">
    <Header/>
    <Main/>
    <Footer/>
  </div>
</template>

<script setup>
import Header from './goga/header.vue'
import Main from './goga/Main.vue'
import Footer from './goga/Footer.vue'
</script>

<style scoped>
#mainSection {
  width: 100%;
  min-height: 100vh;
  background: var(--background);
  display: grid;
  grid-template-rows: auto 1fr auto;
}
</style>