<template>
  <v-card
  class="mb-4 text-on-surface"
  elevation="2"
  color="surface"
>
  <v-card-title>
    <v-avatar color="accent" class="mr-3">
      <span class="text-h6">{{ message.sender?.charAt(0)?.toUpperCase() ?? 'U' }}</span>
    </v-avatar>

    <span class="text-on-surface">{{ message.title }}</span>
  </v-card-title>

  <v-card-subtitle class="text-on-surface">
    Enviado por {{ message.sender }} • {{ formatDate(message.date) }}
  </v-card-subtitle>

  <v-card-text class="text-on-surface">
    {{ message.preview }}
  </v-card-text>

  <v-card-actions>
    <v-spacer></v-spacer>
    <v-btn color="primary" variant="text" @click="openDialog">Leer más</v-btn>
  </v-card-actions>

  <!-- DIALOG -->
  <v-dialog v-model="showDialog" max-width="650px" transition="dialog-bottom-transition">
    <v-card
      class="pa-4 rounded-xl"
      elevation="6"
      color="surface"
    >

      <!-- ENCABEZADO -->
      <div class="d-flex align-center mb-3">
        <v-avatar color="accent" class="mr-3">
          <span class="text-h6 text-on-surface">{{ message.sender.charAt(0).toUpperCase() }}</span>
        </v-avatar>

        <div>
          <h2 class="text-h6 font-weight-bold text-on-surface mb-1">
            {{ message.title }}
          </h2>

          <div class="text-caption text-on-surface">
            {{ message.sender }} • {{ formatDate(message.date) }}
          </div>
        </div>

        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" variant="text" @click="showDialog = false"></v-btn>
      </div>

      <v-divider></v-divider>

      <!-- CONTENIDO DEL TICKET -->
      <v-card-text class="mt-4 text-on-surface" style="max-height: 300px; overflow-y: auto;">

        <template v-if="fullMessage">
          <div class="ticket-container">

            <div class="text-center mb-4">
              <h3 class="text-h6 font-weight-bold text-on-surface">Recibo de Compra</h3>
              <div class="text-caption text-medium-emphasis">
                {{ formatEventDate(fullMessage.EventDate) }}
              </div>
            </div>

            <v-divider class="my-3"></v-divider>

            <!-- Cliente -->
            <div class="mb-3">
              <div class="text-subtitle-2 font-weight-medium text-on-surface">Cliente</div>
              <div>{{ fullMessage.FirstName }} {{ fullMessage.LastName }}</div>
              <div class="text-caption text-on-surface">{{ fullMessage.EmailAddress }}</div>
            </div>

            <v-divider class="my-3"></v-divider>

            <!-- Dirección -->
            <div class="mb-3">
              <div class="text-subtitle-2 font-weight-medium text-on-surface">Dirección</div>
              <div>{{ fullMessage.AddressLine }}</div>
              <div>{{ fullMessage.State }}, {{ fullMessage.Country }}</div>
              <div>{{ fullMessage.ZipCode }}</div>
            </div>

            <v-divider class="my-3"></v-divider>

            <!-- Pago -->
            <div class="mb-3">
              <div class="text-subtitle-2 font-weight-medium">Pago</div>
              <div>Tarjeta: **** **** **** {{ fullMessage.CardNumber.slice(-4) }}</div>
              <div>Método: {{ getPaymentMethod(fullMessage.PaymentMethod) }}</div>
            </div>

            <v-divider class="my-3"></v-divider>

            <!-- TOTAL -->
            <div class="d-flex justify-space-between">
              <strong>Total:</strong>
              <strong class="text-primary">${{ fullMessage.TotalPrice }}</strong>
            </div>

            <v-divider class="my-3"></v-divider>

            <div class="text-caption text-medium-emphasis mt-2">
              Evento: {{ fullMessage.EventType }}
            </div>

          </div>
        </template>

        <template v-else>
          <div class="d-flex justify-center py-8">
            <v-progress-circular indeterminate></v-progress-circular>
          </div>
        </template>

      </v-card-text>

      <!-- ACCIONES -->
      <v-divider class="mt-4"></v-divider>

      <v-card-actions class="pt-4">
        <v-spacer></v-spacer>
        <v-btn color="primary" class="px-6 py-2" variant="flat" rounded="lg" @click="showDialog = false">
          Cerrar
        </v-btn>
      </v-card-actions>

    </v-card>
  </v-dialog>
</v-card>

</template>

<script setup>
import { ref, watch } from 'vue'
import { useSignalRConnection } from '@/composables/useSignalR'

const props = defineProps({
  message: { type: Object, required: true }
})

const emit = defineEmits(['delete'])

const showDialog = ref(false)
const fullMessage = ref(null)

const { connection } = useSignalRConnection()

const formatDate = (date) =>
  new Date(date).toLocaleDateString()

const openDialog = () => {
  showDialog.value = true
}

const formatEventDate = (date) => {
  const d = new Date(date)
  return d.toLocaleString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getPaymentMethod = (code) => {
  const methods = {
    1: 'Tarjeta de crédito',
    2: 'Tarjeta de débito',
    3: 'PayPal',
    4: 'Transferencia'
  }
  return methods[code] || 'Método desconocido'
}

// Cargar el mensaje completo al abrir el diálogo
watch(showDialog, (isOpen) => {
  if (isOpen) {
    try {
      fullMessage.value = JSON.parse(props.message.fullContent)
    } catch {
      fullMessage.value = null
      console.error("FullMessage no es JSON válido:", props.message.fullContent)
    }
  }
})
</script>
