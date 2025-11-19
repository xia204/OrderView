<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-12">
          <v-card-title class="text-h5 text-center py-4 bg-primary text-white">
            Bienvenido
          </v-card-title>

          <v-card-text class="pa-6">
            <v-form @submit.prevent="handleLogin" ref="form">
              <v-text-field
                v-model="credentials.username"
                prepend-icon="mdi-account"
                label="Usuario"
                type="text"
                required
                :rules="[v => !!v || 'Usuario es requerido']"
              ></v-text-field>

              <v-text-field
                v-model="credentials.password"
                prepend-icon="mdi-lock"
                label="Contraseña"
                :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                :type="showPassword ? 'text' : 'password'"
                @click:append="showPassword = !showPassword"
                required
                :rules="[v => !!v || 'Contraseña es requerida']"
              ></v-text-field>

              <v-alert
                v-if="error"
                type="error"
                class="mb-4"
                density="comfortable"
              >
                {{ error }}
              </v-alert>

              <v-card-actions class="pa-0">
                <v-spacer></v-spacer>
                <v-btn
                  color="primary"
                  size="large"
                  type="submit"
                  :loading="loading"
                  block
                >
                  Iniciar Sesión
                </v-btn>
              </v-card-actions>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const form = ref(null)
const loading = ref(false)
const error = ref(null)
const showPassword = ref(false)

const credentials = ref({
  username: '',
  password: ''
})

const handleLogin = async () => {
  const { valid } = await form.value.validate()

  if (!valid) return

  loading.value = true
  error.value = null

  try {
    const response = await axios.post('https://localhost:7073/api/Auth/login', credentials.value)

    // Esperamos que la respuesta incluya: accessToken, refreshToken, expiresAt, user
    const { accessToken, refreshToken, expiresAt, user } = response.data

    if (!accessToken) {
      throw new Error('Respuesta inválida del servidor: falta accessToken')
    }

    // Guardar tokens y usuario en localStorage
    localStorage.setItem('accessToken', accessToken)
    if (refreshToken) localStorage.setItem('refreshToken', refreshToken)
    if (expiresAt) localStorage.setItem('expiresAt', expiresAt)
    if (user) localStorage.setItem('user', JSON.stringify(user))

    // Redirigir al home
    router.push('/home')
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al iniciar sesión'
  } finally {
    loading.value = false
  }
}
</script>