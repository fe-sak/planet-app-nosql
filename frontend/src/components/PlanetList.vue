<template>
  <v-container>
    <v-card class="mx-auto" max-width="1200">
      <v-card-title class="d-flex align-center">
        <v-icon class="mr-2">mdi-planet</v-icon>
        Planet Catalog
        <v-spacer></v-spacer>
        <v-btn to="/add" color="primary" prepend-icon="mdi-plus"> Add Planet </v-btn>
      </v-card-title>

      <v-card-text>
        <v-row class="mb-6">
          <v-col cols="12" md="4">
            <v-text-field
              v-model="filters.search"
              label="Search planets or stars"
              clearable
              prepend-icon="mdi-magnify"
              @update:model-value="fetchPlanets"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="2">
            <v-text-field
              v-model="filters.minMass"
              label="Min mass (Earth)"
              type="number"
              clearable
              @update:model-value="fetchPlanets"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="2">
            <v-text-field
              v-model="filters.maxMass"
              label="Max mass (Earth)"
              type="number"
              clearable
              @update:model-value="fetchPlanets"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="2">
            <v-select
              v-model="filters.planetType"
              :items="planetTypes"
              label="Planet Type"
              clearable
              @update:model-value="fetchPlanets"
            ></v-select>
          </v-col>
          <v-col cols="12" md="2" class="d-flex align-center">
            <v-btn @click="resetFilters" variant="outlined" color="secondary">
              Reset
            </v-btn>
          </v-col>
        </v-row>

        <v-data-table
          :headers="headers"
          :items="planets"
          :loading="loading"
          :items-per-page="10"
          class="elevation-1"
        >
          <template v-slot:item.tipo_planeta="{ item }">
            <v-chip :color="getPlanetTypeColor(item.tipo_planeta)" dark>
              {{ item.tipo_planeta }}
            </v-chip>
          </template>

          <template v-slot:item.massa_terra="{ item }">
            {{ formatNumber(item.dados_fisicos?.massa_terra, ' M⊕') }}
          </template>

          <template v-slot:item.raio_km="{ item }">
            {{ formatNumber(item.dados_fisicos?.raio_km, ' km') }}
          </template>

          <template v-slot:item.gravidade="{ item }">
            {{ formatNumber(item.dados_fisicos?.gravidade, ' m/s²') }}
          </template>

          <template v-slot:item.distancia_anos_luz="{ item }">
            {{ formatDistance(item.dados_fisicos?.distancia_anos_luz) }}
          </template>

          <template v-slot:loading>
            <v-skeleton-loader type="table-row@10"></v-skeleton-loader>
          </template>
        </v-data-table>

        <v-row v-if="pagination" class="mt-4">
          <v-col cols="12" class="text-center">
            <span class="text-caption">
              Page {{ pagination.page }} of {{ pagination.pages }} 
              ({{ pagination.total }} planets total)
            </span>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { apiClient } from '../utils/api.js'

const planets = ref([]);
const loading = ref(false);
const pagination = ref(null);

const filters = ref({
  search: '',
  minMass: '',
  maxMass: '',
  planetType: '',
  page: 1
});

const planetTypes = [
  { title: 'All', value: 'all' },
  { title: 'Gasoso', value: 'gasoso' },
  { title: 'Rochoso', value: 'rochoso' },
  { title: 'Anão', value: 'anao' },
];

const headers = [
  { title: 'Name', key: 'nome', sortable: true },
  { title: 'Type', key: 'tipo_planeta', sortable: true },
  { title: 'Mass (Earth)', key: 'massa_terra', sortable: false },
  { title: 'Radius (km)', key: 'raio_km', sortable: false },
  { title: 'Gravity (m/s²)', key: 'gravidade', sortable: false },
  { title: 'Distance (ly)', key: 'distancia_anos_luz', sortable: false },
  { title: 'Star', key: 'estrela_nome', sortable: true },
  { title: 'Galaxy', key: 'galaxia_nome', sortable: true },
];

function formatNumber(value, suffix = '') {
  if (value === null || value === undefined || value === '') return 'N/A';

  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return 'N/A';

  return num.toFixed(2) + suffix;
}

function formatDistance(value) {
  if (value === null || value === undefined || value === '') return 'N/A';

  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return 'N/A';

  if (num === 0) return '0 ly (Solar System)';
  return num.toFixed(2) + ' ly';
}

function getPlanetTypeColor(type) {
  const colors = {
    Gasoso: 'orange',
    Rochoso: 'green',
    Anão: 'blue',
    Desconhecido: 'grey',
  };
  return colors[type] || 'grey';
}

async function fetchPlanets() {
  loading.value = true
  try {
    const params = new URLSearchParams()
    if (filters.value.search) params.append('search', filters.value.search)
    if (filters.value.minMass) params.append('minMass', filters.value.minMass)
    if (filters.value.maxMass) params.append('maxMass', filters.value.maxMass)
    if (filters.value.planetType) params.append('planetType', filters.value.planetType)
    if (filters.value.page) params.append('page', filters.value.page)
    
    const response = await apiClient.get(`/planets?${params}`)
    planets.value = response.data || response
    pagination.value = response.pagination
  } catch (error) {
    console.error('Error fetching planets:', error)
    planets.value = []
  } finally {
    loading.value = false
  }
}

function resetFilters() {
  filters.value = {
    search: '',
    minMass: '',
    maxMass: '',
    planetType: '',
    page: 1
  };
  fetchPlanets();
}

onMounted(() => {
  fetchPlanets();
});
</script>