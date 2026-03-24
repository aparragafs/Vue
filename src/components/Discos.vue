<template>
  <div class="section">
    <div class="section-header">
      <h2>Discos</h2>
      <v-btn color="primary" size="small" @click="openDisco()">+ Agregar</v-btn>
    </div>

    <div class="scroll-row">
      <template v-if="store.discos.length">
        <v-card
          v-for="disc in store.discos"
          :key="disc.id"
          class="media-card"
          elevation="4"
        >
          <v-card-title>
            <v-tooltip activator="parent" location="top">
              {{ disc.titulo }}
            </v-tooltip>

            {{ disc.titulo }}
          </v-card-title>

          <v-card-subtitle>
            {{ getArtistName(disc.artistaId) }}
          </v-card-subtitle>

          <v-card-actions class="justify-space-between">
            <v-btn icon @click="openDisco(disc)">
              <v-icon>mdi-pencil</v-icon>
            </v-btn>

            <v-btn icon color="error" @click="removeDisc(disc.id)">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </template>

      <div v-else class="empty-state">
        No hay discos todavía
      </div>
    </div>

    <!-- DIALOG -->
    <v-dialog v-model="dialogDisco" max-width="400">
      <v-card>
        <v-card-title>
          {{ discoEditando ? 'Editar disco' : 'Nuevo disco' }}
        </v-card-title>

        <v-card-text>
          <v-text-field label="Título" v-model="tituloDisco" />

          <v-select
            label="Artista"
            :items="store.artistas"
            item-title="nombre"
            item-value="id"
            v-model="artistaId"
          />
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn text @click="dialogDisco = false">Cancelar</v-btn>
          <v-btn color="primary" @click="saveDisco">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '@/stores/main'

const store = useMainStore()

const dialogDisco = ref(false)
const discoEditando = ref(null)
const tituloDisco = ref('')
const artistaId = ref(null)

function openDisco(disc = null) {
  discoEditando.value = disc
  tituloDisco.value = disc ? disc.titulo : ''
  artistaId.value = disc ? disc.artistaId : null
  dialogDisco.value = true
}

function saveDisco() {
  if (!tituloDisco.value || !artistaId.value) return

  if (discoEditando.value) {
    store.editDisco(
      discoEditando.value.id,
      tituloDisco.value,
      artistaId.value
    )
  } else {
    store.addDisco(
      tituloDisco.value,
      artistaId.value
    )
  }

  dialogDisco.value = false
}

function removeDisc(id) {
  store.deleteDisco(id)
}

function getArtistName(id) {
  const a = store.artistas.find(a => a.id === id)
  return a ? a.nombre : 'Desconocido'
}
</script>