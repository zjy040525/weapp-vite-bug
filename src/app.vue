<script setup lang="ts">
import { pages } from 'weapp-vite/auto-routes'

defineAppJson({
  pages,
  window: {},
  style: 'v2',
  componentFramework: 'glass-easel',
})

console.log('env', import.meta.env)
</script>

<style src="./app.css"></style>
