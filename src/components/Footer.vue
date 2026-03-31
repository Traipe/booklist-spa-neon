<template>
  <footer class="cyber-footer">
    <div class="footer-content">
      <div class="footer-logo">
      <img src="../assets/traipe_logo16.png" alt="Logo Traipe" class="logo-img" />
      </div>

      <div class="footer-info">
        <p class="copyright">&copy; 2026 <span>Jimena Traipe</span>. Todos los derechos reservados.</p>
        <p class="tagline">Desarrolladora Full Stack | Chile 🇨🇱</p>
      </div>

      <div class="footer-line"></div>
    </div>
  </footer>
</template>

<style >
.cyber-footer {
  background-color: #b75a9b;
  padding: 40px 20px;
  margin-top: 50px;
  border-top: 1px solid var(--cyber-lavender);
  text-align: center;
}

.footer-content {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.logo-img {
  height: 60px; /* Ajusta según el tamaño de tu logo */
  filter: drop-shadow(0 0 5px var(--cyber-blue)); /* Efecto neón al logo */
  transition: transform 0.3s ease;
}

.logo-img:hover {
  transform: scale(1.1);
}

.footer-info p {
  margin: 5px 0;
  font-family: 'Outfit', sans-serif !important;
  font-size: 0.9rem;
  color: var(--text-light);
  opacity: 0.8;
}

.footer-info span {
  color: var(--cyber-pink);
  font-weight: 700;
  text-shadow: 0 0 8px var(--cyber-pink);
}

.tagline {
  color: var(--cyber-blue);
  font-size: 0.8rem !important;
  letter-spacing: 1px;
}

.footer-line {
  width: 50px;
  height: 2px;
  background: var(--cyber-pink);
  box-shadow: 0 0 10px var(--cyber-pink);
  margin-top: 10px;
}
.logo-img {
  filter: drop-shadow(0 0 8px var(--cyber-blue));
}
</style>