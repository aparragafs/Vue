// stores/main.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { v4 as uuid } from 'uuid'
import axios from 'axios'

export const useMainStore = defineStore('main', () => {
  const artistas = ref([])
  const discos = ref([])
  const personajes = ref([])
  const loading = ref(false)
  const error = ref(null)

  // ARTISTAS

  //Crear artista
  const addArtista = (nombre) => {
    artistas.value.push({ id: uuid(), nombre })
  }

  //Editar artista
  const editArtista = (id, nombre) => {
    const a = artistas.value.find(a => a.id === id)
    if (a) a.nombre = nombre
  }

  //Eliminar artista
  const deleteArtista = (id) => {
    const tieneDiscos = discos.value.some(d => d.artistaId === id)
    if (tieneDiscos) {
      throw new Error('No se puede borrar un artista con discos asociados')
    }
    artistas.value = artistas.value.filter(a => a.id !== id)
  }

  // DISCOS

  //Crear Disco
  const addDisco = (titulo, artistaId) => {
    discos.value.push({ id: uuid(), titulo, artistaId })
  }

  //Editar Disco
  const editDisco = (id, titulo, artistaId) => {
    const d = discos.value.find(d => d.id === id)
    if (d) {
      d.titulo = titulo
      d.artistaId = artistaId
    }
  }

  //Borrar Disco
  const deleteDisco = (id) => {
    discos.value = discos.value.filter(d => d.id !== id)
  }

  const fetchPersonajes = async () => {
    loading.value = true
    error.value = null

    try {
      const res = await axios.get('https://hp-api.onrender.com/api/characters')
      personajes.value = res.data

    } catch (e) {
      error.value = 'Error cargando personajes'
      console.error(e)

    } finally {
      loading.value = false
    }
  }

  return {
    artistas,
    discos,
    addArtista,
    editArtista,
    deleteArtista,
    addDisco,
    editDisco,
    deleteDisco,
    personajes,
    loading,
    error,
    fetchPersonajes
  }
})