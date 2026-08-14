<script setup lang="ts">
import { pages } from 'weapp-vite/auto-routes'

defineAppJson({
  pages,
  style: 'v2',
  componentFramework: 'glass-easel',
  sitemapLocation: 'sitemap.json',
})
</script>
