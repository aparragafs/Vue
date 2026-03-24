<template>
  <div class="section">
    <div class="section-header">
      <h2>Artistas</h2>
      <v-btn color="primary" size="small" @click="openArtista()">+ Agregar</v-btn>
    </div>

    <div class="scroll-row">
      <template v-if="store.artistas.length">
        <v-card
          v-for="artist in store.artistas"
          :key="artist.id"
          class="media-card"
          elevation="4"
        >
          <v-card-title>
            <v-tooltip activator="parent" location="top">
              {{ artist.nombre }}
            </v-tooltip>

            {{ artist.nombre }}
          </v-card-title>

          <v-card-actions class="justify-space-between">
            <v-btn icon @click="openArtista(artist)">
              <v-icon>mdi-pencil</v-icon>
            </v-btn>

            <v-btn icon color="error" @click="remove(artist.id)">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </template>

      <div v-else class="empty-state">
        No hay artistas todavía
      </div>
    </div>

    <!-- DIALOG -->
    <v-dialog v-model="dialogArtista" max-width="400">
      <v-card>
        <v-card-title>
          {{ artistaEditando ? 'Editar artista' : 'Nuevo artista' }}
        </v-card-title>

        <v-card-text>
          <v-text-field label="Nombre" v-model="nombreArtista" />
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn text @click="dialogArtista = false">Cancelar</v-btn>
          <v-btn color="primary" @click="saveArtista">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '@/stores/main'

const store = useMainStore()

const dialogArtista = ref(false)
const artistaEditando = ref(null)
const nombreArtista = ref('')

function openArtista(artist = null) {
  artistaEditando.value = artist
  nombreArtista.value = artist ? artist.nombre : ''
  dialogArtista.value = true
}

function saveArtista() {
  if (!nombreArtista.value) return

  if (artistaEditando.value) {
    store.editArtista(artistaEditando.value.id, nombreArtista.value)
  } else {
    store.addArtista(nombreArtista.value)
  }

  dialogArtista.value = false
}

function remove(id) {
  try {
    store.deleteArtista(id)
  } catch (e) {
    alert(e.message)
  }
}
</script>