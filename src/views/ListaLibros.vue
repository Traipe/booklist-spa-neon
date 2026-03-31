<template>
  <section class="counter-section">
  <h3 class="counter-title">Sesión Activa</h3>
  <div class="counter-display">{{ counter }}</div>
  <div class="button-group">
    <button @click="decrement" class="btn-neon btn-dec">-</button>
    <button @click="increment" class="btn-neon btn-inc">+</button>
  </div>
</section>
  <div class="lista-container">
    <section class="formulario-section">
      <h3>Registrar Nuevo Libro</h3>
      <form @submit.prevent="agregarLibro" class="form-libro">
        <div class="field">
          <label>Título:</label>
          <input v-model="nuevoLibro.titulo" type="text" @keyup.enter="agregarLibro" required />
        </div>
        <div class="field">
          <label>Autor:</label>
          <input v-model="nuevoLibro.autor" type="text" required />
        </div>
        <div class="field">
          <label>Categoría:</label>
          <select v-model="nuevoLibro.categoria">
            <option value="Tecnología">Tecnología</option>
            <option value="Ficción">Ficción</option>
            <option value="Ensayo">Ensayo</option>
          </select>
        </div>
        <button type="submit" class="btn-add">Añadir al Catálogo</button>
      </form>
    </section>

    <section class="book-section">
      <h3>Libros Disponibles</h3>
      <div v-if="libros.length > 0" class="grid-libros">
        <div v-for="(libro, index) in libros" :key="index" class="book-item-container">
          <Libro :titulo="libro.titulo" :autor="libro.autor" :categoria="libro.categoria" :imagen="libro.imagen" />
          <div class="actions">
            <router-link :to="'/libros/' + index" class="btn-detail">Ver Detalle</router-link>
            <button @click="eliminarLibro(index)" class="btn-delete">Eliminar</button>
          </div>
        </div>
      </div>
      <p v-else class="mensaje-vacio">No hay libros en el catálogo.</p>
    </section>
  </div>
</template>

<script>
// Los dos puntos '../' sirven para salir de la carpeta 'views'
import Libro from '../components/Libro.vue';

export default {
  components: { Libro },
  data() {
    return {
      counter: 0, // Contador para la sección de sesión activa
      nuevoLibro: { titulo: "", autor: "", categoria: "Ficción", descripcion: "", imagen: "" },
      libros: [
        { titulo: "Aprender Vue 3", autor: "Evan You", categoria: "Tecnología", imagen: "https://picsum.photos/id/24/150/200" },
        { titulo: "El Quijote", autor: "Miguel de Cervantes", categoria: "Clásico", imagen: "https://picsum.photos/id/367/150/200" }
      ]
    };
  },
  methods: {
    agregarLibro() {
      const nuevo = { ...this.nuevoLibro, imagen: "https://via.placeholder.com/150x200?text=Nuevo" };
      this.libros.push(nuevo);
      this.nuevoLibro = { titulo: "", autor: "", categoria: "Ficción", descripcion: "", imagen: "" };
    },
    eliminarLibro(index) {
      if (confirm("¿Eliminar este libro?")) this.libros.splice(index, 1);
    },
    increment() {
      this.counter++;
    },
    decrement() {
      if (this.counter > 0) this.counter--;
    },
  }
};
</script>

<style scoped>
.lista-container {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
}
.counter-section {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  border: 1px dashed var(--cyber-lavender);
  border-radius: 15px;
}

.counter-display {
  font-size: 4rem;
  font-weight: 700;
  color: var(--text-light);
  /* Brillo neón azul/lavanda */
  text-shadow: 0 0 10px var(--cyber-blue), 0 0 20px var(--cyber-blue);
  margin: 10px 0;
}

.btn-neon {
  background: transparent;
  border: 2px solid;
  padding: 10px 25px;
  font-size: 1.5rem;
  cursor: pointer;
  transition: 0.3s;
  margin: 0 10px;
}

.btn-inc {
  border-color: var(--cyber-pink);
  color: var(--cyber-pink);
}

.btn-inc:hover {
  background: var(--cyber-pink);
  color: black;
  box-shadow: 0 0 20px var(--cyber-pink);
}

.btn-dec {
  border-color: var(--cyber-blue);
  color: var(--cyber-blue);
}

.btn-dec:hover {
  background: var(--cyber-blue);
  color: black;
  box-shadow: 0 0 20px var(--cyber-blue);
}

.formulario-section {
  background: #121212;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid var(--cyber-blue);
  margin-bottom: 40px;
}

.form-libro {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.field label {
  display: block;
  color: var(--cyber-pink);
  margin-bottom: 5px;
}

.field input, .field select {
  width: 100%;
  padding: 10px;
  background: #000;
  border: 1px solid var(--cyber-lavender);
  color: white;
  border-radius: 4px;
}

.btn-add {
  background-color: var(--cyber-pink);
  color: var(--cyber-black);
  font-weight: bold;
  padding: 12px;
  border: none;
  cursor: pointer;
  transition: 0.3s;
  text-transform: uppercase;
}

.btn-add:hover {
  box-shadow: 0 0 15px var(--cyber-pink);
  transform: translateY(-2px);
}

.grid-libros {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 25px;
  margin-top: 20px;
}

.book-item-container {
  background: #2c7d94;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid var(--cyber-lavender);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  margin-top: 15px;
}

.btn-detail {
  background: var(--cyber-blue);
  color: white;
  text-align: center;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
  font-size: 0.8rem;
}

.btn-delete {
  background: transparent;
  color: #ff4444;
  border: 1px solid #ff4444;
  padding: 5px;
  cursor: pointer;
}

.btn-delete:hover {
  background: #ff4444;
  color: white;
}
</style>