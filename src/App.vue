<template>
  <v-app>

    <!-- NAVBAR + DRAWER SOLO SI ESTÁ AUTENTICADO -->
    <template v-if="isAuthenticated">
      <v-app-bar
        color="primary"
        elevation="2"
        class="transition-ease"
      >
        <v-app-bar-nav-icon
          class="mr-2"
          @click="toggleDrawer"
        ></v-app-bar-nav-icon>

        <v-app-bar-title class="font-weight-medium">
          Mi Tienda
        </v-app-bar-title>

        <v-spacer></v-spacer>

        <v-btn icon @click="toggleTheme">
          <v-icon>mdi-theme-light-dark</v-icon>
        </v-btn>

        <v-btn icon>
          <v-badge :content="cartItemCount" :value="cartItemCount" color="error">
            <v-icon>mdi-cart"></v-icon>
          </v-badge>
        </v-btn>

        <v-btn icon @click="userMenu = !userMenu">
          <v-icon>mdi-account-circle"></v-icon>
        </v-btn>

        <!-- MENU USUARIO -->
        <v-menu
          v-model="userMenu"
          :close-on-content-click="false"
          location="bottom end"
        >
          <v-card class="pa-2">
            <v-list>
              <v-list-item
                :title="userName"
                :subtitle="userEmail"
              ></v-list-item>

              <v-divider class="my-2"></v-divider>

              <v-list-item
                @click="handleLogout"
                prepend-icon="mdi-logout"
                title="Cerrar Sesión"
              ></v-list-item>
            </v-list>
          </v-card>
        </v-menu>
      </v-app-bar>

      <!-- DRAWER -->
      <v-navigation-drawer
        v-model="drawer"
        :temporary="isMobile"
        :permanent="!isMobile"
        class="transition-ease"
      >
        <v-list nav density="compact">
          <v-list-item prepend-icon="mdi-home" title="Inicio" to="/home" />
          <v-list-item prepend-icon="mdi-cart" title="Ordenar" to="/orders" />
          <v-list-item prepend-icon="mdi-gift-outline" title="Pedidos" to="/inbox" />
          <!--<v-list-item prepend-icon="mdi-list" title="Consultar" to="/list-orders"/>-->
        </v-list>
      </v-navigation-drawer>
    </template>

    <!-- CONTENIDO CON TRANSICIÓN CORRECTA -->
    <v-main class="pt-4">
      <router-view v-slot="{ Component }">
        <transition name="fade-slide" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>

  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme, useDisplay } from 'vuetify'

const router = useRouter()
const theme = useTheme()
const { mobile } = useDisplay()

const drawer = ref(false)
const userMenu = ref(false)
const cartItemCount = ref(0)

const isMobile = computed(() => mobile.value)

const toggleDrawer = () => {
  drawer.value = !drawer.value
}

const isAuthenticated = computed(() => {
  return localStorage.getItem('accessToken') !== null
})

const userName = computed(() => {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  return user.name || user.username || 'Usuario'
})

const userEmail = computed(() => {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  return user.email || ''
})

const toggleTheme = () => {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

const handleLogout = () => {
  localStorage.clear()
  router.push('/login')
}
</script>

<style>
/* Animación para el cambio de vistas */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Suavidad para AppBar & Drawer */
.transition-ease {
  transition: all 0.25s ease !important;
}

body {
  font-family: 'Roboto', sans-serif;
}
</style>
