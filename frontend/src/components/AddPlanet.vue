<template>
  <v-container>
    <v-card class="mx-auto" max-width="800">
      <v-card-title class="d-flex align-center">
        <v-icon class="mr-2">mdi-plus-circle</v-icon>
        Add New Planet
        <v-spacer></v-spacer>
        <v-btn to="/" variant="text" prepend-icon="mdi-arrow-left"> Back to List </v-btn>
      </v-card-title>

      <v-card-text>
        <v-form ref="formRef" @submit.prevent="submitForm">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.nome"
                label="Planet Name *"
                :rules="nameRules"
                maxlength="50"
                counter
                required
              ></v-text-field>
            </v-col>

            <v-col cols="12" md="6">
              <v-select
                v-model="form.estrela_id"
                :items="stars"
                item-title="display"
                item-value="_id"
                label="Orbit Around Star *"
                :rules="starRules"
                required
                :loading="loadingStars"
                :disabled="loadingStars"
              >
                <template v-slot:prepend-item v-if="stars.length === 0">
                  <v-list-item>
                    <v-list-item-title class="text-caption text-grey">
                      No stars available. Please seed the database first.
                    </v-list-item-title>
                  </v-list-item>
                  <v-divider></v-divider>
                </template>
              </v-select>
            </v-col>

            <v-col cols="12">
              <v-card variant="outlined" class="mb-4">
                <v-card-title class="text-subtitle-1 d-flex align-center">
                  <v-icon class="mr-2" size="small">mdi-information</v-icon>
                  Physical Data
                </v-card-title>
                <v-card-text>
                  <v-row>
                    <v-col cols="12" md="4">
                      <v-text-field
                        v-model="form.dados_fisicos.massa_terra"
                        label="Mass (Earth masses) *"
                        type="number"
                        step="0.01"
                        :rules="massRules"
                        hint="Must be positive"
                        required
                      ></v-text-field>
                    </v-col>

                    <v-col cols="12" md="4">
                      <v-text-field
                        v-model="form.dados_fisicos.raio_km"
                        label="Radius (km) *"
                        type="number"
                        step="0.01"
                        :rules="radiusRules"
                        hint="Must be positive"
                        required
                      ></v-text-field>
                    </v-col>

                    <v-col cols="12" md="4">
                      <v-text-field
                        v-model="form.dados_fisicos.gravidade"
                        label="Gravity (m/s²)"
                        type="number"
                        step="0.01"
                        :rules="gravityRules"
                        hint="Earth = 9.81"
                      ></v-text-field>
                    </v-col>

                    <v-col cols="12">
                      <v-text-field
                        v-model="form.dados_fisicos.distancia_anos_luz"
                        label="Distance from Star (light years)"
                        type="number"
                        step="0.01"
                        :rules="distanceRules"
                        hint="0 for solar system planets"
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12">
              <v-select
                v-model="form.tipo_planeta"
                :items="planetTypes"
                label="Planet Type *"
                :rules="planetTypeRules"
                required
                @update:model-value="resetTypeFields"
              ></v-select>
            </v-col>

            <template v-if="form.tipo_planeta === 'gasoso'">
              <v-col cols="12">
                <v-card variant="outlined" class="mb-4">
                  <v-card-title class="text-subtitle-1 d-flex align-center">
                    <v-icon class="mr-2" size="small" color="orange">mdi-weather-windy</v-icon>
                    Gas Giant Data
                  </v-card-title>
                  <v-card-text>
                    <v-row>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.dados_gasoso.temperatura_atmosfera"
                          label="Atmosphere Temperature (°C)"
                          type="number"
                          step="0.01"
                          :rules="gasosoTempRules"
                          hint="e.g., -150 for Jupiter"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.dados_gasoso.velocidade_ventos"
                          label="Wind Speed (km/h) *"
                          type="number"
                          step="0.01"
                          :rules="windSpeedRules"
                          hint="e.g., 400 for Jupiter"
                          required
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-col>
            </template>

            <template v-if="form.tipo_planeta === 'rochoso'">
              <v-col cols="12">
                <v-card variant="outlined" class="mb-4">
                  <v-card-title class="text-subtitle-1 d-flex align-center">
                    <v-icon class="mr-2" size="small" color="green">mdi-terrain</v-icon>
                    Rocky Planet Data
                  </v-card-title>
                  <v-card-text>
                    <v-row>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="form.dados_rochoso.topografia" 
                          label="Topography"
                          maxlength="100"
                          counter
                          hint="e.g., Mountains and oceans"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="form.dados_rochoso.vulcanismo" 
                          label="Volcanism"
                          maxlength="100"
                          counter
                          hint="e.g., Moderate, High, Low"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.dados_rochoso.temperatura_superficie"
                          label="Surface Temperature (°C)"
                          type="number"
                          step="0.01"
                          :rules="rochosoTempRules"
                          hint="Earth = 15°C"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-checkbox
                          v-model="form.dados_rochoso.presencia_agua_liquida"
                          label="Liquid Water Present"
                          color="primary"
                        ></v-checkbox>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.dados_rochoso.campo_magnetico"
                          label="Magnetic Field (μT)"
                          type="number"
                          step="0.01"
                          :rules="magneticFieldRules"
                          hint="Earth = 31 μT"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-col>
            </template>

            <template v-if="form.tipo_planeta === 'anao'">
              <v-col cols="12">
                <v-card variant="outlined" class="mb-4">
                  <v-card-title class="text-subtitle-1 d-flex align-center">
                    <v-icon class="mr-2" size="small" color="blue">mdi-snowflake</v-icon>
                    Dwarf Planet Data
                  </v-card-title>
                  <v-card-text>
                    <v-row>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="form.dados_anao.criovulcanismo" 
                          label="Cryovolcanism"
                          maxlength="100"
                          counter
                          hint="e.g., Possible, Active, None"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.dados_anao.albedo"
                          label="Albedo *"
                          type="number"
                          step="0.01"
                          :rules="albedoRules"
                          hint="0 to 1 (Earth = 0.3)"
                          required
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12">
                        <v-checkbox
                          v-model="form.dados_anao.gelo_volatil"
                          label="Has Volatile Ice"
                          color="primary"
                        ></v-checkbox>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-col>
            </template>

            <v-col cols="12">
              <v-card variant="outlined" class="mb-4">
                <v-card-title class="text-subtitle-1 d-flex align-center">
                  <v-icon class="mr-2" size="small">mdi-format-list-checks</v-icon>
                  Optional Data
                </v-card-title>
                <v-card-text>
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="form.composicao_atmosfera"
                        label="Atmosphere Composition"
                        placeholder="e.g., Nitrogen, Oxygen"
                        hint="Comma-separated elements"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="form.composicao_crosta"
                        label="Crust Composition"
                        placeholder="e.g., Silicates, Iron"
                        hint="Comma-separated elements"
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-btn
            type="submit"
            color="primary"
            size="large"
            :loading="loading"
            :disabled="!isFormValid || loadingStars"
            block
            class="mt-4"
          >
            <v-icon class="mr-2">mdi-plus</v-icon>
            Add Planet
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="5000" location="top">
      <div class="d-flex align-center">
        <v-icon class="mr-2">{{ snackbar.icon }}</v-icon>
        {{ snackbar.message }}
      </div>
      <template v-slot:actions>
        <v-btn icon @click="snackbar.show = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { apiClient } from '../utils/api.js'

const router = useRouter();
const loading = ref(false);
const loadingStars = ref(false);
const stars = ref([]);
const formRef = ref();

const snackbar = ref({
  show: false,
  message: '',
  color: 'success',
  icon: 'mdi-check-circle'
});

const form = ref({
  nome: '',
  estrela_id: '',
  tipo_planeta: '',
  dados_fisicos: {
    massa_terra: '',
    raio_km: '',
    gravidade: '',
    distancia_anos_luz: '0'
  },
  dados_gasoso: {
    temperatura_atmosfera: '',
    velocidade_ventos: ''
  },
  dados_rochoso: {
    topografia: '',
    vulcanismo: '',
    temperatura_superficie: '',
    presencia_agua_liquida: false,
    campo_magnetico: ''
  },
  dados_anao: {
    criovulcanismo: '',
    albedo: '',
    gelo_volatil: false
  },
  composicao_atmosfera: '',
  composicao_crosta: ''
});

const nameRules = [
  v => !!v || 'Planet name is required',
  v => (v && v.length <= 50) || 'Name must be less than 50 characters'
];

const starRules = [
  v => !!v || 'Star selection is required'
];

const massRules = [
  v => !!v || 'Mass is required',
  v => v > 0 || 'Mass must be positive',
  v => v <= 999999 || 'Mass too large (max 999,999 Earth masses)'
];

const radiusRules = [
  v => !!v || 'Radius is required',
  v => v > 0 || 'Radius must be positive',
  v => v <= 999999 || 'Radius too large (max 999,999 km)'
];

const gravityRules = [
  v => !v || Math.abs(v) <= 999.99 || 'Gravity must be reasonable (max 999.99 m/s²)'
];

const distanceRules = [
  v => !v || v >= 0 || 'Distance must be non-negative',
  v => !v || v <= 9999999.999 || 'Distance too large (max 9,999,999.999 ly)'
];

const planetTypeRules = [
  v => !!v || 'Planet type is required'
];

const gasosoTempRules = [
  v => !v || Math.abs(v) <= 9999.99 || 'Temperature out of range'
];

const windSpeedRules = [
  v => {
    if (form.value.tipo_planeta === 'gasoso' && !v) {
      return 'Wind speed is required for gas giants';
    }
    if (v && v < 0) return 'Wind speed must be non-negative';
    if (v && v > 9999.99) return 'Wind speed too high';
    return true;
  }
];

const rochosoTempRules = [
  v => !v || Math.abs(v) <= 9999.99 || 'Temperature out of range'
];

const magneticFieldRules = [
  v => !v || Math.abs(v) <= 9999.99 || 'Magnetic field too strong'
];

const albedoRules = [
  v => {
    if (form.value.tipo_planeta === 'anao' && !v) {
      return 'Albedo is required for dwarf planets';
    }
    if (v && (v < 0 || v > 1)) return 'Albedo must be between 0 and 1';
    return true;
  }
];

const planetTypes = [
  { title: 'Select planet type', value: '' },
  { title: 'Gasoso (Gas Giant)', value: 'gasoso' },
  { title: 'Rochoso (Rocky Planet)', value: 'rochoso' },
  { title: 'Anão (Dwarf Planet)', value: 'anao' }
];

const isFormValid = computed(() => {
  const basicValid = form.value.nome && 
                    form.value.estrela_id && 
                    form.value.tipo_planeta &&
                    form.value.dados_fisicos.massa_terra &&
                    form.value.dados_fisicos.raio_km;
  
  if (!basicValid) return false;
  
  if (form.value.tipo_planeta === 'gasoso') {
    return !!form.value.dados_gasoso.velocidade_ventos;
  }
  
  if (form.value.tipo_planeta === 'anao') {
    return !!form.value.dados_anao.albedo;
  }
  
  return true;
});

function resetTypeFields() {
  form.value.dados_gasoso = {
    temperatura_atmosfera: '',
    velocidade_ventos: ''
  };
  form.value.dados_rochoso = {
    topografia: '',
    vulcanismo: '',
    temperatura_superficie: '',
    presencia_agua_liquida: false,
    campo_magnetico: ''
  };
  form.value.dados_anao = {
    criovulcanismo: '',
    albedo: '',
    gelo_volatil: false
  };
}

async function fetchStars() {
  loadingStars.value = true;
  try {
    const data = await apiClient.get('/orbits');
    
    if (data && data.length > 0) {
      stars.value = data.map((star) => ({
        _id: star.id_orbita_estrela,
        display: `${star.estrela_nome} (${(star.raio_km / 149600000).toFixed(2)} AU)`,
        estrela_nome: star.estrela_nome,
        raio_km: star.raio_km
      }));
      console.log(`Loaded ${stars.value.length} stars`);
    } else {
      stars.value = [];
      showSnackbar('No stars found. Please seed the database first.', 'warning', 'mdi-alert');
    }
  } catch (error) {
    console.error('Error fetching stars:', error);
    stars.value = [];
    showSnackbar('Failed to load stars. Please check if backend is running.', 'error', 'mdi-alert-circle');
  } finally {
    loadingStars.value = false;
  }
}

function showSnackbar(message, color = 'success', icon = 'mdi-check-circle') {
  snackbar.value = {
    show: true,
    message,
    color,
    icon
  };
}

async function submitForm() {
  const { valid } = await formRef.value.validate();
  
  if (!valid) {
    showSnackbar('Please fix form errors before submitting.', 'error', 'mdi-alert-circle');
    return;
  }

  loading.value = true;
  
  try {
    const planetData = {
      nome: form.value.nome.trim(),
      estrela_id: form.value.estrela_id,
      tipo_planeta: form.value.tipo_planeta,
      dados_fisicos: {
        massa_terra: parseFloat(form.value.dados_fisicos.massa_terra),
        raio_km: parseFloat(form.value.dados_fisicos.raio_km),
        gravidade: form.value.dados_fisicos.gravidade ? parseFloat(form.value.dados_fisicos.gravidade) : 0,
        distancia_anos_luz: form.value.dados_fisicos.distancia_anos_luz ? parseFloat(form.value.dados_fisicos.distancia_anos_luz) : 0
      }
    };

    if (form.value.tipo_planeta === 'gasoso') {
      planetData.dados_gasoso = {
        temperatura_atmosfera: form.value.dados_gasoso.temperatura_atmosfera ? parseFloat(form.value.dados_gasoso.temperatura_atmosfera) : 0,
        velocidade_ventos: parseFloat(form.value.dados_gasoso.velocidade_ventos)
      };
    } else if (form.value.tipo_planeta === 'rochoso') {
      planetData.dados_rochoso = {
        topografia: form.value.dados_rochoso.topografia.trim() || '',
        vulcanismo: form.value.dados_rochoso.vulcanismo.trim() || '',
        temperatura_superficie: form.value.dados_rochoso.temperatura_superficie ? parseFloat(form.value.dados_rochoso.temperatura_superficie) : 0,
        presencia_agua_liquida: Boolean(form.value.dados_rochoso.presencia_agua_liquida),
        campo_magnetico: form.value.dados_rochoso.campo_magnetico ? parseFloat(form.value.dados_rochoso.campo_magnetico) : 0
      };
    } else if (form.value.tipo_planeta === 'anao') {
      planetData.dados_anao = {
        criovulcanismo: form.value.dados_anao.criovulcanismo.trim() || '',
        albedo: parseFloat(form.value.dados_anao.albedo),
        gelo_volatil: Boolean(form.value.dados_anao.gelo_volatil)
      };
    }

    if (form.value.composicao_atmosfera && form.value.composicao_atmosfera.trim()) {
      planetData.composicao_atmosfera = form.value.composicao_atmosfera
        .split(',')
        .map(item => item.trim())
        .filter(item => item);
    }

    if (form.value.composicao_crosta && form.value.composicao_crosta.trim()) {
      planetData.composicao_crosta = form.value.composicao_crosta
        .split(',')
        .map(item => item.trim())
        .filter(item => item);
    }

    console.log('Submitting planet data:', planetData);
    
    const result = await apiClient.post('/planets', planetData);
    console.log('Planet created:', result);
    
    showSnackbar(`Planet "${form.value.nome}" added successfully!`, 'success', 'mdi-check-circle');
    
    resetForm();
    
    setTimeout(() => {
      router.push('/');
    }, 2000);
    
  } catch (error) {
    console.error('Error adding planet:', error);
    
    let errorMessage = 'Error adding planet. Please try again.';
    if (error.message && error.message.includes('Failed to fetch')) {
      errorMessage = 'Cannot connect to server. Please check if backend is running.';
    } else if (error.message && error.message.includes('404')) {
      errorMessage = 'Server endpoint not found. Please check backend configuration.';
    } else if (error.message && error.message.includes('Star not found')) {
      errorMessage = 'Selected star not found in database.';
    }
    
    showSnackbar(errorMessage, 'error', 'mdi-alert-circle');
  } finally {
    loading.value = false;
  }
}

function resetForm() {
  form.value = {
    nome: '',
    estrela_id: '',
    tipo_planeta: '',
    dados_fisicos: {
      massa_terra: '',
      raio_km: '',
      gravidade: '',
      distancia_anos_luz: '0'
    },
    dados_gasoso: {
      temperatura_atmosfera: '',
      velocidade_ventos: ''
    },
    dados_rochoso: {
      topografia: '',
      vulcanismo: '',
      temperatura_superficie: '',
      presencia_agua_liquida: false,
      campo_magnetico: ''
    },
    dados_anao: {
      criovulcanismo: '',
      albedo: '',
      gelo_volatil: false
    },
    composicao_atmosfera: '',
    composicao_crosta: ''
  };
  
  if (formRef.value) {
    formRef.value.reset();
  }
}

onMounted(() => {
  fetchStars();
  console.log('AddPlanet component mounted');
});
</script>

<style scoped>
.v-card {
  border-radius: 12px;
}

.v-card-title {
  font-weight: 600;
}

.v-text-field, .v-select {
  margin-bottom: 4px;
}

.v-checkbox {
  margin-top: 8px;
}
</style>