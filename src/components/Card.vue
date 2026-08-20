<script setup lang="ts">
const props = defineProps<{
  title?: string
}>()
</script>

<template>
  <view class="card">
    <view class="title">{{ props.title }}</view>
    <slot />
  </view>
</template>

<style scoped>
.card {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 10px;
}
</style>
