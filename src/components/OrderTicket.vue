<template>
  <v-container class="py-10">
    <v-row justify="center">
      <v-col cols="12" md="6" lg="5">
        <v-card class="pa-6 rounded-xl elevation-3" style="border: 2px dashed #ccc">

          <v-row class="mb-4" align="center" justify="center">
            <v-icon size="60" color="primary">mdi-receipt</v-icon>
          </v-row>

          <v-card-title class="text-h6 font-weight-bold text-center">
            Orden de Compra
          </v-card-title>

          <v-divider class="my-4" />

          <div v-if="order">
            <v-row>
              <v-col cols="12">
                <p class="font-weight-bold">Cliente:</p>
                <p>{{ order.firstName }} {{ order.lastName }}</p>
              </v-col>

              <v-col cols="12">
                <p class="font-weight-bold">Email:</p>
                <p>{{ order.emailAddress }}</p>
              </v-col>

              <v-col cols="12">
                <p class="font-weight-bold">Dirección:</p>
                <p>
                  {{ order.addressLine }}, {{ order.state }}, {{ order.country }}  
                  ({{ order.zipCode }})
                </p>
              </v-col>

              <v-col cols="12">
                <p class="font-weight-bold">Total:</p>
                <p class="text-h5 font-weight-bold text-green">
                  $ {{ order.totalPrice }}
                </p>
              </v-col>

              <v-col cols="12">
                <p class="font-weight-bold">Método de pago:</p>
                <p>{{ methodName(order.paymentMethod) }}</p>
              </v-col>

              <v-divider class="my-4" />

              <v-col cols="12" class="text-center text-caption">
                Código de seguimiento:
                <br />
                <strong>{{ order.userName }}-{{ order.id }}</strong>
              </v-col>
            </v-row>
          </div>

          <div v-else class="text-center py-8">
            <v-progress-circular indeterminate color="primary"></v-progress-circular>
          </div>

        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import { useRoute } from "vue-router";

const route = useRoute();
const order = ref(null);

const methodName = (value) => {
  switch (value) {
    case 1: return "Tarjeta";
    case 2: return "PayPal";
    default: return "Desconocido";
  }
};

onMounted(async () => {
  try {
    const userName = route.params.userName;
    const response = await axios.get(`https://localhost:7224/api/v1/Order/${userName}`);
    order.value = response.data;
  } catch (error) {
    console.error("Error al obtener la orden:", error);
  }
});
</script>
