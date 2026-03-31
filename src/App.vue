<template>
  <div id="app" class="main-container">
    <Navbar />

    <header class="header-main">
      <h1>Editorial Nova</h1>
      <p v-show="userName" class="welcome-msg">Bienvenido/a: <strong>{{ userName }}</strong></p>
    </header>

    <router-view></router-view>

    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';

export default {
  components: { Navbar, Footer },
  data() {
    return {
      userName: "Traipe"
    };
  }
};
</script>

<style> /* SIN 'scoped' para que sea global */
:root {
  --cyber-blue: #6699CC;
  --cyber-pink: #FF69B4;
  --cyber-lavender: #7B68EE;
  --text-light: #f2b8ee;
}

/* La animación debe estar AQUÍ para que todos la usen */
@keyframes flicker {
  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
    text-shadow: 
      0 0 7px var(--text-light),
      0 0 10px var(--cyber-pink),
      0 0 21px var(--cyber-pink),
      0 0 42px var(--cyber-pink);
  }
  20%, 22%, 24%, 55% {
    text-shadow: 0 0 2px var(--cyber-pink);
  }
}
</style>