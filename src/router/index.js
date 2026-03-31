import { createRouter, createWebHistory } from 'vue-router';
import InicioView from '../views/InicioView.vue';
import ListaLibros from '../views/ListaLibros.vue';
import DetalleLibro from '../views/DetalleLibro.vue';

const routes = [
  { path: '/', name: 'Inicio', component: InicioView },
  { path: '/libros', name: 'ListaLibros', component: ListaLibros },
  // Ruta dinámica con parámetro :id y props: true para pasar el ID al componente
  { path: '/libros/:id', name: 'DetalleLibro', component: DetalleLibro, props: true }
];

const router = createRouter({
  history: createWebHistory(), // Esto es vital para que las rutas funcionen sin el # en la URL
  routes
});

export default router;