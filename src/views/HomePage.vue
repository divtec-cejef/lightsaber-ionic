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

        <!-- Le bouton power (Chapitre 2.4) -->

        <!-- Le selecteur de couleur (Chapitre 2.5) -->

      </div>
    </ion-content>
  </ion-page>
</template>
