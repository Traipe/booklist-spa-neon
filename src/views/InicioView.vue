<template>
  <div class="view-container">
    <div class="hero-content">
      <h2 class="neon-title">Bienvenido a Editorial Nova</h2>
      <p class="subtitle">Gestiona tu catálogo de libros de forma moderna y fluida.</p>
      
      <router-link to="/libros" class="btn-cyber">
        ENTRAR AL CATÁLOGO
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.view-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 70vh; /* Centrado vertical */
  text-align: center;
}

.neon-title {
  color: var(--cyber-blue);
  font-size: 2.5rem;
  margin-bottom: 1rem;
  text-shadow: 0 0 10px var(--cyber-blue);
}

.subtitle {
  color: var(--text-light);
  margin-bottom: 2rem;
  opacity: 0.8;
}

.btn-cyber {
  display: inline-block;
  padding: 15px 30px;
  background-color: transparent;
  color: var(--cyber-pink);
  border: 2px solid var(--cyber-pink);
  text-decoration: none;
  font-weight: 700;
  border-radius: 5px;
  transition: all 0.3s ease;
  box-shadow: 0 0 10px rgba(255, 105, 180, 0.2);
}

.btn-cyber:hover {
  background-color: var(--cyber-pink);
  color: var(--cyber-black);
  box-shadow: 0 0 20px var(--cyber-pink);
  transform: scale(1.05);
}
</style>