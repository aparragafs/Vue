<template>
  <div class="bg-dark">

    <div class="section">

      <!--Volver -->
      <v-btn
        variant="text"
        prepend-icon="mdi-arrow-left"
        class="mb-4"
        @click="$router.back()"
      >
        Volver
      </v-btn>

      <!--CARD -->
      <v-card class="media-card detalle-card">

        <v-img
          :src="personaje?.image || 'https://via.placeholder.com/300x300'"
          height="280"
          cover
        />

        <v-card-text>

          <div class="detalle-title">
            {{ personaje?.name }}
          </div>

          <div class="detalle-info">
            <p><strong>Casa:</strong> {{ personaje?.house || 'Sin casa' }}</p>
            <p><strong>Actor:</strong> {{ personaje?.actor }}</p>
            <p><strong>Especie:</strong> {{ personaje?.species }}</p>
            <p><strong>Género:</strong> {{ personaje?.gender }}</p>
          </div>

        </v-card-text>

      </v-card>

    </div>

  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useMainStore } from '@/stores/main'

const route = useRoute()
const store = useMainStore()

onMounted(() => {
  store.fetchPersonajes()
})

const personaje = computed(() =>
  store.personajes.find(p => p.name === route.params.name)
)
</script>