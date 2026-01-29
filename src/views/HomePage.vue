<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-y="false" class="saber-content">
      <div class="saber-scene">

        <!-- Assemblage du sabre : lame + poignee groupees -->
        <div class="saber-assembly">
          <!-- La lame solide (rectangle fin et colore) -->
          <div
              class="blade"
              :class="{ 'blade--on': isOn }"
              :style="{ '--blade-color': activeColor }"
          ></div>
          <!-- Le halo (meme forme mais floutee, pour l'effet glow) -->
          <div
              class="blade-glow"
              :class="{ 'blade-glow--on': isOn }"
              :style="{ '--blade-color': activeColor }"
          ></div>

          <!-- La poignee du sabre -->
          <div class="hilt">
            <div class="hilt-top"></div>
            <div class="hilt-grip">
              <!-- 6 rainures decoratives sur la poignee -->
              <div class="hilt-ridge" v-for="n in 6" :key="n"></div>
            </div>
            <div class="hilt-pommel"></div>
          </div>

        </div>

        <!-- Le bouton power (icone SVG standard) -->
        <button
            class="power-btn"
            :class="{ 'power-btn--on': isOn }"
            :style="{ '--btn-color': activeColor }"
            @click="toggle"
        >
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none"
               stroke="currentColor" stroke-width="2.5"
               stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="2" x2="12" y2="12" />
            <path d="M16.24 7.76a6 6 0 1 1-8.49 0" />
          </svg>
        </button>

        <!-- Le selecteur de couleur (visible uniquement quand le sabre est eteint) -->
        <div class="color-picker" v-show="!isOn">
          <button
              v-for="color in colors"
              :key="color.name"
              class="color-swatch"
              :class="{ 'color-swatch--active': selectedColor === color.value }"
              :style="{ background: color.value }"
              @click="selectedColor = color.value"
          >
          </button>
        </div>

      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue';
import { IonContent, IonPage } from '@ionic/vue';
import { Capacitor } from '@capacitor/core';

// Import des trois composables
import { useLightsaberSound } from '@/composables/useLightsaberSound';
import { useMotionDetector } from '@/composables/useMotionDetector';
import { useHapticFeedback } from '@/composables/useHapticFeedback';

// ---- Etat reactif ----

const colors = [
  { name: 'blue', value: '#4488ff' },
  { name: 'green', value: '#44ff44' },
  { name: 'red', value: '#ff2222' },
  { name: 'purple', value: '#bb44ff' },
  { name: 'yellow', value: '#ffdd00' },
];

const isOn = ref(false);
const selectedColor = ref(colors[0].value);
const activeColor = computed(() => selectedColor.value);

// ---- Initialisation des composables ----

// Sons
const { startHum, stopHum, playIgnite, playRetract, playSwing } =
    useLightsaberSound();

// Vibrations
const { vibrateIgnite, vibrateSwing, vibrateRetract } =
    useHapticFeedback();

// Callback appele quand un swing est detecte par l'accelerometre
function onSwingDetected() {
  if (!isOn.value) return; // Securite : pas de swing si le sabre est eteint
  playSwing();
  vibrateSwing();
}

// Detection de mouvement (on lui passe le callback)
const { start: startMotion, stop: stopMotion } =
    useMotionDetector(onSwingDetected);

// ---- Toggle ON/OFF ----

async function toggle() {
  if (isOn.value) {
    // --- Extinction ---
    isOn.value = false;
    playRetract();       // Son d'extinction
    vibrateRetract();    // Vibration
    stopHum();           // Arret du bourdonnement
    await stopMotion();  // Arret de l'accelerometre
  } else {
    // --- Allumage ---
    isOn.value = true;
    playIgnite();        // Son d'allumage
    vibrateIgnite();     // Vibration
    // On demarre le hum apres 400ms (pour laisser le son d'allumage finir)
    setTimeout(() => {
      if (isOn.value) startHum();
    }, 400);
    await startMotion(); // Demarrage de l'accelerometre
  }
}

// ---- Configuration StatusBar (uniquement sur mobile natif) ----

if (Capacitor.isNativePlatform()) {
  import('@capacitor/status-bar').then(({ StatusBar, Style }) => {
    StatusBar.setStyle({ style: Style.Dark });
    StatusBar.setBackgroundColor({ color: '#000000' });
  });
}

// ---- Nettoyage a la destruction du composant ----

onBeforeUnmount(async () => {
  stopHum();
  await stopMotion();
});
</script>

<style scoped>
/* Fond noir pour toute la page */
.saber-content {
  --background: #000;
}

/* Conteneur principal : flex vertical, elements alignes en bas */
.saber-scene {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  padding-bottom: 80px;
  position: relative;
  overflow: hidden;
}

/* ---- Assemblage lame + poignee ---- */

/*
 * Le saber-assembly regroupe la lame et la poignee.
 * Il est en position relative pour que la lame (absolute)
 * se positionne par rapport a lui.
 */
.saber-assembly {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 3;
}

/* La lame solide */
.blade {
  /* Positionnee juste au-dessus de l'assemblage (= au-dessus de la poignee) */
  position: absolute;
  bottom: 100%;
  left: 50%;
  width: 8px;
  height: 55vh;
  border-radius: 4px 4px 0 0;
  background: var(--blade-color, #4488ff);
  /* translateX(-50%) centre la lame, scaleY(0) la rend invisible */
  transform: translateX(-50%) scaleY(0);
  transform-origin: bottom center;
  /* Animation fluide avec courbe de Bezier pour un effet "snap" */
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
  will-change: transform;
  z-index: 2;
}

/* Quand allumee : la lame atteint sa taille complete */
.blade--on {
  transform: translateX(-50%) scaleY(1);
}

/* Le halo lumineux (meme position, plus large, floute) */
.blade-glow {
  position: absolute;
  bottom: 100%;
  left: 50%;
  width: 30px;
  height: 55vh;
  border-radius: 15px 15px 0 0;
  background: var(--blade-color, #4488ff);
  opacity: 0;
  /* Le flou cree l'effet de lueur */
  filter: blur(18px);
  transform: translateX(-50%) scaleY(0);
  transform-origin: bottom center;
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1),
  opacity 0.4s ease;
  will-change: transform, opacity;
  z-index: 1;
}

/* Quand allumee : le halo pulse doucement */
.blade-glow--on {
  transform: translateX(-50%) scaleY(1);
  opacity: 0.6;
  animation: pulse-glow 2s ease-in-out infinite;
}

/* Animation de pulsation du halo */
@keyframes pulse-glow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 0.75; }
}

/* ---- Poignee ---- */
.hilt {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Embout superieur (emetteur) */
.hilt-top {
  width: 18px;
  height: 20px;
  background: linear-gradient(to bottom, #888, #aaa);
  border-radius: 3px 3px 0 0;
  border: 1px solid #666;
}

/* Corps de la poignee */
.hilt-grip {
  width: 22px;
  height: 100px;
  background: linear-gradient(to right, #555, #777, #555);
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  border-left: 1px solid #444;
  border-right: 1px solid #444;
}

/* Rainures decoratives */
.hilt-ridge {
  width: 24px;
  height: 2px;
  background: #444;
  border-radius: 1px;
}

/* Base de la poignee */
.hilt-pommel {
  width: 26px;
  height: 14px;
  background: linear-gradient(to bottom, #777, #555);
  border-radius: 0 0 4px 4px;
  border: 1px solid #444;
  border-top: none;
}


/* ---- Bouton power ---- */
.power-btn {
  margin-top: 30px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2px solid #444;
  background: #1a1a1a;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 3;
  /* Supprime le flash bleu au tap sur mobile */
  -webkit-tap-highlight-color: transparent;
}

/* Effet visuel au moment du tap */
.power-btn:active {
  transform: scale(0.92);
}

/* Etat allume : bordure et glow de la couleur du sabre */
.power-btn--on {
  border-color: var(--btn-color, #4488ff);
  color: var(--btn-color, #4488ff);
  box-shadow: 0 0 20px var(--btn-color, #4488ff);
}

/* ---- Selecteur de couleur ---- */
.color-picker {
  display: flex;
  gap: 16px;
  margin-top: 40px;
  z-index: 3;
}

.color-swatch {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #333;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  -webkit-tap-highlight-color: transparent;
}

.color-swatch:active {
  transform: scale(0.9);
}

/* Pastille selectionnee : bordure blanche + legere lueur */
.color-swatch--active {
  border-color: #fff;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.4);
  transform: scale(1.15);
}
</style>
