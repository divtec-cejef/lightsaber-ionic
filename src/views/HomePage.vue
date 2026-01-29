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

        <!-- La poignee du sabre (Chapitre 2.3) -->

        <!-- Le bouton power (Chapitre 2.4) -->

        <!-- Le selecteur de couleur (Chapitre 2.5) -->

      </div>
    </ion-content>
  </ion-page>
</template>
