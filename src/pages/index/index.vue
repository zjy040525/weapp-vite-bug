<script setup lang="ts">
import Card from '@/components/Card.vue'
import Query from '@/components/Query.vue'

async function queryFn() {
  return new Promise<string[]>((resolve) => {
    setTimeout(() => {
      resolve(['foo', 'bar'])
    }, 1000)
  })
}
</script>

<template>
  <Card title="嵌套自定义组件导致被嵌套的自定义组件的函数类型 Prop 丢失">
    <Query v-slot="{ label, data }" :query-fn="queryFn" label="Result">
      <view>{{ label }}: {{ data }}</view>
    </Query>
  </Card>
  <view>⬇️ 未嵌套自定义组件</view>
  <Query v-slot="{ label, data }" :query-fn="queryFn" label="Result">
    <view>{{ label }}: {{ data }}</view>
  </Query>
</template>

<style scoped>
page {
  padding: 20px;
  box-sizing: border-box;
}
</style>
