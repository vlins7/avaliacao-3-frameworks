<template>
   <v-row>
      <v-col v-for="stat in stats" :key="stat.label" cols="6" :sm="cols">
         <v-card class="stat-card glow-border text-center pa-4" height="100%">
            <v-icon :color="stat.color" size="32" class="mb-2">{{
               stat.icon
            }}</v-icon>
            <div
               class="stat-value font-weight-black"
               :style="{
                  color: stat.color,
                  fontFamily: 'Orbitron, sans-serif',
               }"
            >
               {{ stat.value }}
            </div>
            <div
               class="text-caption mt-1"
               style="
                  color: rgba(255, 255, 255, 0.5);
                  text-transform: uppercase;
                  letter-spacing: 0.08em;
               "
            >
               {{ stat.label }}
            </div>
         </v-card>
      </v-col>
   </v-row>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
   total: { type: Number, required: true },
   zerados: { type: Number, required: true },
   pendentes: { type: Number, required: true },
   totalHoras: { type: Number, required: true },
});

const cols = computed(() => {
   const count = 4;
   return Math.floor(12 / count);
});

const stats = computed(() => [
   {
      label: 'Total de Jogos',
      value: props.total,
      icon: 'mdi-controller-classic',
      color: '#00E5FF',
   },
   {
      label: 'Zerados',
      value: props.zerados,
      icon: 'mdi-trophy',
      color: '#00E676',
   },
   {
      label: 'Pendentes',
      value: props.pendentes,
      icon: 'mdi-progress-clock',
      color: '#FF9100',
   },
   {
      label: 'Horas Totais',
      value: props.totalHoras + 'h',
      icon: 'mdi-clock-fast',
      color: '#FF4081',
   },
]);
</script>

<style scoped>
.stat-card {
   background: #111827 !important;
   transition: transform 0.2s ease;
}
.stat-card:hover {
   transform: translateY(-3px);
}
.stat-value {
   font-size: 2rem;
   line-height: 1;
}
</style>
