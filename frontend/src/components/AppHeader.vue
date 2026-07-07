<template>
  <header class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur">
    <div class="container-page flex h-16 items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-white font-bold">DW</div>
        <div>
          <div class="text-lg font-bold">Deposit Wallet</div>
          <div class="text-xs text-slate-500">Secure manual approval platform</div>
        </div>
      </RouterLink>

      <nav class="hidden gap-6 md:flex text-sm font-medium text-slate-600">
        <RouterLink to="/" class="hover:text-slate-950">Home</RouterLink>
        <RouterLink to="/products" class="hover:text-slate-950">Products</RouterLink>
        <RouterLink to="/wallet" class="hover:text-slate-950">Wallet</RouterLink>
        <RouterLink to="/admin" class="hover:text-slate-950">Admin</RouterLink>
      </nav>

      <div class="flex items-center gap-3">
        <RouterLink v-if="!auth.isAuthenticated" to="/login" class="btn-primary">Login</RouterLink>
        <template v-else>
          <span class="hidden text-sm text-slate-600 sm:block">{{ auth.user?.name }}</span>
          <button class="btn-secondary" @click="auth.logout()">Logout</button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
</script>
