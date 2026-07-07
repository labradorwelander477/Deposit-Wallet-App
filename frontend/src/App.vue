<template>
  <div class="min-h-screen bg-slate-50 pb-20 md:pb-8">
    <AppHeader />
    <RouterView />
    <BottomNav />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import BottomNav from './components/BottomNav.vue'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
onMounted(() => auth.fetchMe())
</script>
