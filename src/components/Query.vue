<script setup lang="ts">
import { onShow, ref } from 'wevu'

const props = defineProps<{
  label?: string
  queryFn?: () => Promise<any[]>
}>()

// eslint-disable-next-line no-console
console.log('props', props)

const data = ref<any[]>()

onShow(async () => {
  const result = await props.queryFn?.()
  data.value = result
})
</script>

<template>
  <view>
    <slot :data="data" :label="props.label" />
  </view>
</template>
