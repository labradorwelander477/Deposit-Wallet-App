<template>
  <div class="container-page py-10" v-if="auth.isAuthenticated">
    <div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="space-y-6">
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div class="card p-5"><div class="text-sm text-slate-500">Available Balance</div><div class="mt-2 text-3xl font-bold">{{ summary.availableBalance ?? 0 }}</div></div>
          <div class="card p-5"><div class="text-sm text-slate-500">Approved Deposits</div><div class="mt-2 text-3xl font-bold">{{ summary.totalDeposited ?? 0 }}</div></div>
          <div class="card p-5"><div class="text-sm text-slate-500">Spent</div><div class="mt-2 text-3xl font-bold">{{ summary.totalSpent ?? 0 }}</div></div>
          <div class="card p-5"><div class="text-sm text-slate-500">Pending Withdrawals</div><div class="mt-2 text-3xl font-bold">{{ summary.pendingWithdrawals ?? 0 }}</div></div>
        </div>

        <div class="grid gap-6 md:grid-cols-2">
          <div class="card p-6">
            <h2 class="text-2xl font-bold">Deposit</h2>
            <div class="mt-4 space-y-3">
              <input v-model="deposit.amount" class="input" type="number" placeholder="Amount" />
              <input v-model="deposit.token" class="input" placeholder="Token e.g. USDT" />
              <input v-model="deposit.txHash" class="input" placeholder="Transaction hash" />
              <button class="btn-primary w-full" @click="requestDeposit">Request Deposit</button>
            </div>
          </div>

          <div class="card p-6">
            <h2 class="text-2xl font-bold">Withdrawal</h2>
            <div class="mt-4 space-y-3">
              <input v-model="withdrawal.amount" class="input" type="number" placeholder="Amount" />
              <input v-model="withdrawal.walletAddress" class="input" placeholder="Destination wallet" />
              <button class="btn-primary w-full" @click="requestWithdrawal">Request Withdrawal</button>
            </div>
          </div>
        </div>

        <div class="card p-6">
          <div class="flex items-center justify-between gap-4">
            <div>
              <h2 class="text-2xl font-bold">Wallet Connect</h2>
              <p class="mt-1 text-sm text-slate-500">Link MetaMask for faster destination handling.</p>
            </div>
            <div class="text-sm text-slate-600">{{ auth.user?.walletAddress || 'Not connected' }}</div>
          </div>
          <div class="mt-4 flex flex-wrap gap-3">
            <button class="btn-primary" @click="connectWallet">Connect Wallet</button>
            <button class="btn-secondary" @click="disconnectWallet">Disconnect</button>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card p-6">
          <h2 class="text-2xl font-bold">Security Logs</h2>
          <div class="mt-4 space-y-3">
            <div v-for="log in securityLogs" :key="log.id" class="rounded-2xl border border-slate-100 p-4 text-sm">
              <div class="font-semibold">{{ log.ipAddress }}</div>
              <div class="text-slate-500">{{ log.deviceInfo }}</div>
              <div class="mt-1 text-slate-400">{{ formatDate(log.createdAt) }}</div>
            </div>
          </div>
        </div>

        <div class="card p-6">
          <h2 class="text-2xl font-bold">Transactions</h2>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full text-sm">
              <thead class="text-left text-slate-500"><tr><th class="pb-3">Type</th><th class="pb-3">Amount</th><th class="pb-3">Status</th><th class="pb-3">Created</th></tr></thead>
              <tbody>
                <tr v-for="item in transactions" :key="item.id" class="border-t border-slate-100">
                  <td class="py-3">{{ item.type }}</td><td class="py-3">{{ item.amount }}</td><td class="py-3">{{ item.status }}</td><td class="py-3">{{ formatDate(item.createdAt) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="container-page py-10"><div class="card p-8 text-center">Please login to view your wallet.</div></div>
</template>

<script setup>
import { BrowserProvider } from 'ethers'
import { onMounted, reactive, ref } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const summary = ref({})
const transactions = ref([])
const securityLogs = ref([])
const deposit = reactive({ amount: 100, token: 'USDT', txHash: '' })
const withdrawal = reactive({ amount: 50, walletAddress: '' })

function formatDate(value) {
  return new Date(value).toLocaleString()
}

async function load() {
  if (!auth.isAuthenticated) return
  const [summaryRes, txRes, logRes] = await Promise.all([
    api.get('/wallet/summary'),
    api.get('/wallet/transactions'),
    api.get('/wallet/security-logs')
  ])
  summary.value = summaryRes.data
  transactions.value = txRes.data
  securityLogs.value = logRes.data
  await auth.fetchMe()
}

async function requestDeposit() {
  try {
    await api.post('/wallet/deposits', deposit)
    await load()
    alert('Deposit request submitted')
  } catch (error) {
    alert(error.response?.data?.message || 'Deposit failed')
  }
}

async function requestWithdrawal() {
  try {
    await api.post('/wallet/withdrawals', withdrawal)
    await load()
    alert('Withdrawal request submitted')
  } catch (error) {
    alert(error.response?.data?.message || 'Withdrawal failed')
  }
}

async function connectWallet() {
  try {
    if (!window.ethereum) return alert('MetaMask not found')
    const provider = new BrowserProvider(window.ethereum)
    const accounts = await provider.send('eth_requestAccounts', [])
    await api.post('/wallet/connect', { walletAddress: accounts[0], walletType: 'METAMASK' })
    await load()
  } catch (error) {
    alert(error.message || 'Wallet connect failed')
  }
}

async function disconnectWallet() {
  await api.delete('/wallet/connect')
  await load()
}

onMounted(load)
</script>
