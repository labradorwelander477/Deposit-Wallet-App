<template>
  <div class="container-page py-10" v-if="auth.isAdmin">
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="card p-5"><div class="text-sm text-slate-500">Pending Deposits</div><div class="mt-2 text-3xl font-bold">{{ summary.pendingDeposits || 0 }}</div></div>
      <div class="card p-5"><div class="text-sm text-slate-500">Pending Withdrawals</div><div class="mt-2 text-3xl font-bold">{{ summary.pendingWithdrawals || 0 }}</div></div>
      <div class="card p-5"><div class="text-sm text-slate-500">Active Products</div><div class="mt-2 text-3xl font-bold">{{ summary.activeProducts || 0 }}</div></div>
      <div class="card p-5"><div class="text-sm text-slate-500">Users</div><div class="mt-2 text-3xl font-bold">{{ summary.users || 0 }}</div></div>
    </div>

    <div class="mt-8 grid gap-8 xl:grid-cols-2">
      <div class="card p-6">
        <h2 class="text-2xl font-bold">Deposit Requests</h2>
        <div class="mt-4 space-y-3">
          <div v-for="item in deposits" :key="item.id" class="rounded-2xl border border-slate-100 p-4">
            <div class="flex items-start justify-between gap-4">
              <div>
                <div class="font-semibold">{{ item.user.name }} · {{ item.amount }}</div>
                <div class="text-sm text-slate-500">{{ item.token || 'USDT' }} · {{ item.status }}</div>
              </div>
              <div class="flex gap-2" v-if="item.status === 'PENDING'">
                <button class="btn-primary !px-4 !py-2" @click="approveDeposit(item.id)">Approve</button>
                <button class="btn-secondary !px-4 !py-2" @click="rejectDeposit(item.id)">Reject</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card p-6">
        <h2 class="text-2xl font-bold">Withdrawal Requests</h2>
        <div class="mt-4 space-y-3">
          <div v-for="item in withdrawals" :key="item.id" class="rounded-2xl border border-slate-100 p-4">
            <div class="flex items-start justify-between gap-4">
              <div>
                <div class="font-semibold">{{ item.user.name }} · {{ item.amount }}</div>
                <div class="text-sm text-slate-500">{{ item.walletAddress || item.destination || 'Manual payout' }} · {{ item.status }}</div>
              </div>
              <div class="flex gap-2" v-if="item.status === 'PENDING'">
                <button class="btn-primary !px-4 !py-2" @click="approveWithdrawal(item.id)">Approve</button>
                <button class="btn-secondary !px-4 !py-2" @click="rejectWithdrawal(item.id)">Reject</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8 card p-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold">Products</h2>
      </div>
      <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div v-for="item in products" :key="item.id" class="rounded-2xl border border-slate-100 p-4">
          <div class="font-semibold">{{ item.name }}</div>
          <div class="mt-1 text-sm text-slate-500">{{ item.duration }}</div>
          <div class="mt-2 text-lg font-bold">{{ item.price }}</div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="container-page py-10"><div class="card p-8 text-center">Admin access only.</div></div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const summary = ref({})
const deposits = ref([])
const withdrawals = ref([])
const products = ref([])

async function load() {
  if (!auth.isAdmin) return
  const [summaryRes, depositsRes, withdrawalsRes, productsRes] = await Promise.all([
    api.get('/admin/summary'),
    api.get('/admin/deposits'),
    api.get('/admin/withdrawals'),
    api.get('/admin/products')
  ])
  summary.value = summaryRes.data
  deposits.value = depositsRes.data
  withdrawals.value = withdrawalsRes.data
  products.value = productsRes.data
}

async function approveDeposit(id) {
  await api.patch(`/admin/deposits/${id}/approve`)
  await load()
}
async function rejectDeposit(id) {
  await api.patch(`/admin/deposits/${id}/reject`)
  await load()
}
async function approveWithdrawal(id) {
  await api.patch(`/admin/withdrawals/${id}/approve`)
  await load()
}
async function rejectWithdrawal(id) {
  await api.patch(`/admin/withdrawals/${id}/reject`)
  await load()
}

onMounted(load)
</script>
