<template>
  <div class="container-page py-10">
    <div class="mx-auto max-w-md card p-8">
      <h1 class="text-3xl font-bold">Welcome back</h1>
      <p class="mt-2 text-sm text-slate-500">Use the demo accounts to enter the customer or admin area.</p>

      <form class="mt-8 space-y-4" @submit.prevent="submit">
        <input v-model="email" class="input" placeholder="Email" />
        <input v-model="password" class="input" placeholder="Password" type="password" />
        <button class="btn-primary w-full">Login</button>
      </form>

      <div class="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <div><strong>Admin:</strong> admin@example.com / password123</div>
        <div class="mt-1"><strong>User:</strong> demo@example.com / password123</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const email = ref('demo@example.com')
const password = ref('password123')
const auth = useAuthStore()
const router = useRouter()

async function submit() {
  try {
    await auth.login({ email: email.value, password: password.value })
    router.push(auth.isAdmin ? '/admin' : '/wallet')
  } catch (error) {
    alert(error.response?.data?.message || 'Login failed')
  }
}
</script>
