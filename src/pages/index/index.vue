<script setup lang="ts">
import { ref } from 'wevu'
import Count from '@/components/Count.vue'

const value = ref(1_000_000)
</script>

<template>
  <view>在 WXML 中不支持数值分隔符, 启动报错.</view>
  <Count :value="1_000_000" />
  <view>如果是引用, 则正常渲染.</view>
  <Count :value="value" />
</template>
