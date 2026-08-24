<script setup lang="ts">
const props = defineProps<{ value?: number }>()
</script>

<template>
  <view>Count: {{ props.value }}</view>
</template>
