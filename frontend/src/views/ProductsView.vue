<template>
  <div class="container-page py-10">
    <div class="mb-8 flex items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold">Products</h1>
        <p class="mt-2 text-sm text-slate-500">Purchase packages directly from approved wallet balance.</p>
      </div>
      <div class="text-sm text-slate-600" v-if="auth.user">Balance: <strong>{{ auth.user.availableBalance }}</strong></div>
    </div>

    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <div v-for="product in products" :key="product.id" class="card p-6">
        <div class="badge bg-slate-100 text-slate-700">{{ product.duration }}</div>
        <h2 class="mt-4 text-xl font-bold">{{ product.name }}</h2>
        <p class="mt-3 min-h-16 text-sm text-slate-600">{{ product.description }}</p>
        <div class="mt-5 text-3xl font-bold">{{ product.price }}</div>
        <div class="text-sm text-slate-500">wallet balance required</div>
        <button class="btn-primary mt-6 w-full" @click="buy(product.id)">Buy now</button>
      </div>
    </div>

    <div class="mt-10 card p-6">
      <h2 class="text-xl font-bold">My purchases</h2>
      <div class="mt-4 space-y-3 text-sm" v-if="purchases.length">
        <div v-for="item in purchases" :key="item.id" class="rounded-2xl border border-slate-100 p-4">
          <div class="font-semibold">{{ item.productNameSnapshot || item.product?.name }}</div>
          <div class="mt-1 text-slate-500">{{ item.durationSnapshot || item.product?.duration }} · Paid {{ item.amountPaid }}</div>
        </div>
      </div>
      <div v-else class="mt-4 text-sm text-slate-500">No purchases yet.</div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'

const products = ref([])
const purchases = ref([])
const auth = useAuthStore()

async function load() {
  const [{ data: productsData }, { data: purchasesData }] = await Promise.all([
    api.get('/products'),
    auth.isAuthenticated ? api.get('/products/purchases/my') : Promise.resolve({ data: [] })
  ])
  products.value = productsData
  purchases.value = purchasesData
  await auth.fetchMe()
}

async function buy(productId) {
  if (!auth.isAuthenticated) return alert('Please login first')
  try {
    await api.post('/products/buy', { productId })
    await load()
    alert('Purchase completed')
  } catch (error) {
    alert(error.response?.data?.message || 'Purchase failed')
  }
}

onMounted(load)
</script>
