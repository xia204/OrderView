<template>
  <v-container class="py-16">
    <v-row>
      <v-col cols="12">
        <message-card v-for="message in messages" :key="message.id" :message="message" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import MessageCard from '@/components/MessageCard.vue'
import { useSignalRConnection } from '@/composables/useSignalR'

const { messages } = useSignalRConnection()
</script>
