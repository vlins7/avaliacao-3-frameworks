<template>
   <v-card
      class="jogo-card glow-border"
      :class="{ 'zerado-card': jogo.zerado }"
   >
      <!-- Color accent bar -->
      <div class="card-accent" :style="{ background: generoColor }" />

      <v-card-text class="pa-4">
         <div class="d-flex align-start justify-space-between gap-2">
            <div class="flex-grow-1 min-width-0">
               <!-- Título -->
               <div
                  class="text-h6 font-weight-bold mb-1 text-truncate"
                  style="
                     font-family: 'Orbitron', sans-serif;
                     font-size: 0.95rem !important;
                  "
               >
                  {{ jogo.titulo }}
               </div>

               <!-- Chips de info -->
               <div class="d-flex flex-wrap gap-1 mb-2">
                  <v-chip
                     size="x-small"
                     :color="plataformaColor"
                     variant="tonal"
                     prepend-icon="mdi-devices"
                  >
                     {{ jogo.plataforma }}
                  </v-chip>
                  <v-chip
                     size="x-small"
                     color="secondary"
                     variant="tonal"
                     prepend-icon="mdi-tag-outline"
                  >
                     {{ jogo.genero }}
                  </v-chip>
               </div>

               <!-- Horas -->
               <div
                  class="d-flex align-center gap-1 text-caption"
                  style="color: rgba(255, 255, 255, 0.5)"
               >
                  <v-icon size="14" color="accent">mdi-clock-outline</v-icon>
                  <span>{{ jogo.horasJogadas }}h jogadas</span>
               </div>
            </div>

            <!-- Status zerado -->
            <div class="d-flex flex-column align-center">
               <v-icon
                  :color="jogo.zerado ? 'success' : 'rgba(255,255,255,0.2)'"
                  size="28"
               >
                  {{ jogo.zerado ? 'mdi-trophy' : 'mdi-trophy-outline' }}
               </v-icon>
               <span
                  class="text-caption mt-1"
                  :style="{
                     color: jogo.zerado ? '#00E676' : 'rgba(255,255,255,0.3)',
                  }"
               >
                  {{ jogo.zerado ? 'Zerado' : 'Pendente' }}
               </span>
            </div>
         </div>
      </v-card-text>

      <v-divider style="border-color: rgba(255, 255, 255, 0.06)" />

      <v-card-actions class="pa-3 pt-2 pb-2">
         <v-spacer />
         <v-btn
            size="small"
            variant="tonal"
            color="primary"
            prepend-icon="mdi-pencil"
            @click="$emit('editar', jogo.id)"
         >
            Editar
         </v-btn>
         <v-btn
            size="small"
            variant="tonal"
            color="error"
            prepend-icon="mdi-delete"
            @click="$emit('excluir', jogo.id)"
         >
            Excluir
         </v-btn>
      </v-card-actions>
   </v-card>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
   jogo: {
      type: Object,
      required: true,
   },
});

defineEmits(['editar', 'excluir']);

const generoColorMap = {
   'RPG de Ação': '#FF4081',
   Metroidvania: '#00E5FF',
   Plataforma: '#FFD700',
   FPS: '#FF6D00',
   Estratégia: '#69F0AE',
   Aventura: '#E040FB',
   Esportes: '#40C4FF',
   Luta: '#FF1744',
   Simulação: '#CCFF90',
   Terror: '#6200EA',
   Puzzle: '#F8BBD9',
   Outros: '#78909C',
};

const generoColor = computed(
   () => generoColorMap[props.jogo.genero] || '#78909C',
);

const plataformaColorMap = {
   PC: '#00B0FF',
   PS5: '#003791',
   PS4: '#003791',
   Xbox: '#107C10',
   Switch: '#E4000F',
   Mobile: '#FF9100',
};

const plataformaColor = computed(
   () => plataformaColorMap[props.jogo.plataforma] || 'primary',
);
</script>

<style scoped>
.jogo-card {
   background: #111827 !important;
   transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
   position: relative;
   overflow: hidden;
}

.jogo-card:hover {
   transform: translateY(-2px);
   box-shadow: 0 8px 30px rgba(0, 229, 255, 0.15) !important;
}

.zerado-card {
   box-shadow: 0 0 0 1px rgba(0, 230, 118, 0.2) !important;
}

.card-accent {
   height: 3px;
   width: 100%;
}
</style>
