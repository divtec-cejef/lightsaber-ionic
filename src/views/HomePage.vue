<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-y="false" class="saber-content">
      <div class="saber-scene">

        <!-- La lame et son halo lumineux -->
        <div class="blade-container">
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
        </div>

        <!-- La poignee du sabre -->
        <div class="hilt">
          <div class="hilt-top"></div>
          <div class="hilt-grip">
            <!-- 6 rainures decoratives sur la poignee -->
            <div class="hilt-ridge" v-for="n in 6" :key="n"></div>
          </div>
          <div class="hilt-pommel"></div>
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
