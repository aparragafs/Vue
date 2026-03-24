<template>
  <div class="bg-dark">

    <div class="section">

      <!-- HEADER -->
      <div class="section-header">
        <h2>Personajes</h2>

        <v-btn color="primary" prepend-icon="mdi-download" @click="cargarDatos">
          Cargar
        </v-btn>
      </div>

      <!-- BUSCADOR -->
      <v-text-field
        v-model="busqueda"
        label="Buscar personaje o casa"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        density="comfortable"
        class="mb-4"
        hide-details
      />

      <!-- GRID -->
      <v-row>
        <v-col
          v-for="p in paginados"
          :key="p.name"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <v-card
            class="media-card"
            @click="verDetalle(p)"
          >

            <v-img
              :src="p.image || 'https://via.placeholder.com/300x200'"
              height="200"
              contain
            />

            <v-card-title>
              {{ p.name }}
            </v-card-title>

            <v-card-subtitle>
              {{ p.house || 'Sin casa' }}
            </v-card-subtitle>

          </v-card>
        </v-col>
      </v-row>

      <!--EMPTY -->
      <div v-if="!paginados.length" class="empty-state">
        <v-icon size="48">mdi-account</v-icon>
        <p>No hay resultados</p>
      </div>

      <!--PAGINACIÓN -->
      <v-pagination
        v-if="totalPages > 1"
        v-model="page"
        :length="totalPages"
        class="mt-6"
        rounded="circle"
      />

    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useMainStore } from '@/stores/main'
import { useRouter } from 'vue-router'

// ================= DATOS =================
const busqueda = ref('')
const page = ref(1)
const itemsPerPage = 8

const router = useRouter()

const store = useMainStore()

// ================= API =================
function cargarDatos() {
  store.fetchPersonajes()
}

// ================= FILTRO =================
const personajesFiltrados = computed(() => {
  return store.personajes.filter(p => {
    return (
      p.name.toLowerCase().includes(busqueda.value.toLowerCase()) ||
      (p.house && p.house.toLowerCase().includes(busqueda.value.toLowerCase()))
    )
  })
})

// ================= PAGINACIÓN =================
const paginados = computed(() => {
  const start = (page.value - 1) * itemsPerPage
  return personajesFiltrados.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => {
  return Math.ceil(personajesFiltrados.value.length / itemsPerPage)
})

// reset página al buscar
watch(busqueda, () => {
  page.value = 1
})

// ================= DETALLE =================
function verDetalle(p) {
  router.push(`/personaje/${p.name}`)
}
</script>
