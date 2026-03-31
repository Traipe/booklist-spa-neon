<template>
  <div class="card-libro">
    <img :src="imagen" :alt="'Portada de ' + titulo" class="portada" />
    <div class="info">
      <h4>{{ titulo }}</h4>
      <p><strong>Autor:</strong> {{ autor }}</p>
      <p><strong>Categoría:</strong> {{ categoria }}</p>
    </div>
  </div>
</template>

<script>
export default {
  // Definimos qué datos esperamos recibir del padre
  props: {
    titulo: String,
    autor: String,
    categoria: String,
    imagen: {
      type: String,
      default: "https://via.placeholder.com/150x200?text=Sin+Portada"
    }
  }
}
</script>

<style scoped>


.card-libro {
  background: #121212; /* Un gris casi negro para separar del fondo */
  border: 1px solid var(--cyber-lavender);
  padding: 15px;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.card-libro:hover {
  border-color: var(--cyber-pink);
  transform: translateY(-5px);
}

.portada {
  width: 80px;
  height: 120px;
  object-fit: cover;
}
</style>