<script setup lang="ts">

import { useFullscreenImage } from '../composables/useFullscreenImage';

const { closeImage, 
    fullscreenImage, imageWrapper,
    handleMouseMove, resetTransform} = useFullscreenImage()

</script>

<style lang="css" scoped src="../styles/FullscreenImage.css"/>

<template>
    <!-- Fullscreen overlay -->
  <div v-if="fullscreenImage"
    class="image-overlay" 
    @click.self="closeImage">

    <div
      class="image-wrapper"
      @mousemove="handleMouseMove"
      @mouseleave="resetTransform">

      <img :alt="fullscreenImage" :src="fullscreenImage" ref="imageWrapper" />
    
    </div>
  </div>
</template>