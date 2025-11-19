<template>
  <v-container class="py-16">
    <v-row justify="center">
      <v-col cols="12" md="10" lg="8">
        <v-card class="p-6 elevation-4 rounded-xl">

          <v-row>
            <!-- FORMULARIO (3 COLUMNAS) -->
            <v-col cols="12" md="9" class="py-2">
              <v-card-title class="text-h5 font-weight-bold mb-4">
                Crear Orden de Compra
              </v-card-title>

              <v-form v-model="isValid" ref="form">
                
                <v-row dense class="px-4">
                  <v-col cols="12" md="4">
                    <v-text-field v-model="order.userName" label="Usuario" required />
                  </v-col>
                  <v-col cols="12" md="4">
                    <v-text-field v-model="order.firstName" label="Nombre" required />
                  </v-col>
                  <v-col cols="12" md="4">
                    <v-text-field v-model="order.lastName" label="Apellido" required />
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field v-model="order.emailAddress" label="Correo electrónico" required />
                  </v-col>
                  <v-col cols="12" md="6">
                    
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field v-model="order.addressLine" label="Dirección" required />
                  </v-col>
                  <v-col cols="12" md="3">
                    <v-text-field v-model="order.country" label="País" required />
                  </v-col>
                  <v-col cols="12" md="3">
                    <v-text-field v-model="order.state" label="Estado" required />
                  </v-col>

                  <v-col cols="12" md="4">
                    <v-text-field v-model="order.zipCode" label="Código Postal" required />
                  </v-col>
                  <v-col cols="12" md="4">
                    <v-text-field v-model="order.cardName" label="Nombre en Tarjeta" required />
                  </v-col>
                  <v-col cols="12" md="4">
                    <v-text-field v-model="order.cardNumber" label="Número de Tarjeta" required />
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field v-model="order.expiration" label="Expiración" required />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field v-model="order.cvv" label="CVV" type="password" required />
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-select
                      v-model="order.paymentMethod"
                      :items="paymentMethods"
                      label="Método de pago"
                      required
                    />
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field v-model="order.totalPrice" type="number" label="Total" required />
                  </v-col>
                </v-row>

                <v-row class="mt-6 py-4 px-3">
                  <v-col cols="12">
                    <v-btn
                      color="primary"
                      block
                      class="py-6 text-h6"
                      @click="submitOrder"
                    >
                      Enviar Orden
                    </v-btn>
                  </v-col>
                </v-row>
              </v-form>
            </v-col>

            <!-- ICONO (1 COLUMNA) -->
            <v-col cols="12" md="3" class="d-flex align-center justify-center">
              <v-icon size="180" color="primary" class="drop-shadow-md">
                mdi-credit-card
              </v-icon>
            </v-col>
          </v-row>

        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const isValid = ref(false);
const form = ref(null);

const order = ref({
  userName: "",
  totalPrice: null,
  firstName: "",
  lastName: "",
  emailAddress: "",
  addressLine: "",
  country: "",
  state: "",
  zipCode: "",
  cardName: "",
  cardNumber: "",
  expiration: "",
  cvv: "",
  paymentMethod: 1,
});

const paymentMethods = [
  { title: "Tarjeta", value: 1 },
  { title: "PayPal", value: 2 },
];

const submitOrder = async () => {
  if (!form.value.validate()) return;

  try {
    await axios.post("https://localhost:7224/api/v1/Order", order.value);
    alert("Orden creada correctamente");
  } catch (error) {
    console.error(error);
    alert("Ocurrió un error");
  }
};
</script>
