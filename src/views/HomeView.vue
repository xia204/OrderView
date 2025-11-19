<template>
  <v-container fluid class="pa-6 py-16">
    <v-row>
      <v-col cols="12">
        <v-card class="mb-6" color="info">
          <v-card-text class="text-center py-6">
            <h1 class="text-h4 text-white mb-2">Bienvenido a nuestro E-commerce</h1>
            <p class="text-subtitle-1 text-white mb-0">Explora nuestro catálogo de productos</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col
        v-for="product in products"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card height="100%" class="d-flex flex-column">
          <v-img
            :src="product.imageUrl || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_-c9FqbMJa_MeWGXe2GQaRH2ND8W0bk5nZw&s'"
            height="200"
            cover
            class="bg-grey-lighten-2"
          >
            <template v-slot:placeholder>
              <v-row
                class="fill-height ma-0"
                align="center"
                justify="center"
              >
                <v-progress-circular
                  indeterminate
                  color="primary"
                ></v-progress-circular>
              </v-row>
            </template>
          </v-img>

          <v-card-title class="text-truncate">
            {{ product.name }}
          </v-card-title>

          <v-card-text>
            <div class="text-truncate mb-2">{{ product.description }}</div>
            <div class="text-h6 text-primary">${{ product.price.toFixed(2) }}</div>
          </v-card-text>

          <v-card-actions class="mt-auto">
            <v-spacer></v-spacer>
            <v-btn
              color="primary"
              variant="elevated"
              @click="addToCart(product)"
            >
              <v-icon start>mdi-cart</v-icon>
              Agregar
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="3000"
    >
      {{ snackbar.text }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const userName = ref('')
const snackbar = ref({
  show: false,
  text: '',
  color: 'success'
})

// Productos de ejemplo (reemplazar con datos reales de tu API)
const products = ref([
  {
    id: 1,
    name: 'Producto 1',
    description: 'Descripción del producto 1',
    price: 29.99,
    imageUrl: null
  },
  {
    id: 2,
    name: 'Producto 2',
    description: 'Descripción del producto 2',
    price: 39.99,
    imageUrl: null
  },
  {
    id: 3,
    name: 'Producto 3',
    description: 'Descripción del producto 3',
    price: 49.99,
    imageUrl: null
  },
  {
    id: 4,
    name: 'Producto 4',
    description: 'Descripción del producto 4',
    price: 59.99,
    imageUrl: null
  },
  {
    id: 5,
    name: 'Producto 5',
    description: 'Descripción del producto 5',
    price: 86.99,
    imageUrl: null
  },
  {
    id: 6,
    name: 'Producto 6',
    description: 'Descripción del producto 6',
    price: 60.65,
    imageUrl: null
  },
  {
    id: 7,
    name: 'Producto 7',
    description: 'Descripción del producto 7',
    price: 100.00,
    imageUrl: null
  }
])

onMounted(() => {
  // Obtener información del usuario del localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  if (user) {
    userName.value = user.name || user.username || ''
  }
})

const addToCart = (product) => {
  snackbar.value = {
    show: true,
    text: `${product.name} agregado al carrito`,
    color: 'success'
  }
}
</script>
