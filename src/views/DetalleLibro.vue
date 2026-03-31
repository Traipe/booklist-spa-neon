<template>
  <div class="view-container detalle">
    <h2>Detalle del Libro</h2>
    <p>Estás viendo el libro con ID: <strong>{{ id }}</strong></p>
    <router-link to="/libros">← Volver a la lista</router-link>
  </div>
</template>

<script>
export default {
  props: ['id'] // Recibe el parámetro :id de la ruta como una prop
}
</script>