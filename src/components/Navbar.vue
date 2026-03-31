<template>
  <nav class="cyber-navbar">
    <div class="nav-brand">
      <span class="neon-text">NOVA</span>
    </div>

    <div class="nav-links">
      <router-link to="/" class="nav-link">Inicio</router-link>
      <router-link to="/libros" class="nav-link">Catálogo</router-link>
    </div>
  </nav>
</template>

<style scoped>
.cyber-navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  height: 70px;
  background-color: rgba(0, 0, 0, 0.9); /* Negro con transparencia */
  border-bottom: 2px solid var(--cyber-blue); /* #6699CC */
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(8px); /* Efecto vidrio esmerilado */
}

.neon-text {
  font-weight: 700;
  font-size: 1.8rem;
  color: var(--cyber-pink); /* #FF69B4 */
  text-shadow: 0 0 10px var(--cyber-pink);
  letter-spacing: 2px;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-link {
  text-decoration: none;
  color: var(--cyber-blue);
  font-weight: 400;
  text-transform: uppercase;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: var(--cyber-lavender); /* #7B68EE */
  text-shadow: 0 0 8px var(--cyber-lavender);
}

/* CLASE AUTOMÁTICA DE VUE ROUTER: Resalta dónde estás parado */
.router-link-active {
  color: var(--cyber-pink) !important;
  font-weight: 700;
  text-shadow: 0 0 10px var(--cyber-pink);
  border-bottom: 2px solid var(--cyber-pink);
  padding-bottom: 5px;
}
</style>