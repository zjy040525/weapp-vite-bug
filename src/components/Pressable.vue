<script setup lang="ts">
</script>

<template>
  <view class="transition" hover-class="pressable" :hover-stay-time="150">
    <slot />
  </view>
</template>

<style scoped>
.transition {
  transition: all 0.15s;
}

.pressable {
  opacity: 0.9;
  transform: scale(0.98);
}
</style>
