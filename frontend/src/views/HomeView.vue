<template>
  <div>
    <section class="container-page py-12 lg:py-20">
      <div class="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span class="badge bg-brand-100 text-brand-700">Company introduction</span>
          <h1 class="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Manual review financial operations with a modern customer wallet experience.</h1>
          <p class="mt-5 max-w-xl text-lg text-slate-600">
            We provide a secure customer platform for deposits, withdrawals, product purchases, and wallet linking — paired with a clear admin approval workflow designed for trust and operational control.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink to="/products" class="btn-primary">Explore Products</RouterLink>
            <RouterLink to="/wallet" class="btn-secondary">Open Wallet</RouterLink>
          </div>
          <div class="mt-8 grid grid-cols-3 gap-4">
            <div class="card p-4"><div class="text-2xl font-bold">Wallet</div><div class="text-sm text-slate-500">deposit review</div></div>
            <div class="card p-4"><div class="text-2xl font-bold">Wallet</div><div class="text-sm text-slate-500">withdrawal review</div></div>
            <div class="card p-4"><div class="text-2xl font-bold">Wallet</div><div class="text-sm text-slate-500">connect ready</div></div>
          </div>
        </div>
        <div class="card overflow-hidden bg-slate-950 p-8 text-white">
          <div class="rounded-3xl bg-white/10 p-6">
            <h2 class="text-2xl font-semibold">How the platform works</h2>
            <div class="mt-6 space-y-4 text-sm text-slate-200">
              <div>1. Customer submits a deposit request.</div>
              <div>2. Admin verifies and approves manually.</div>
              <div>3. Approved amount becomes wallet balance.</div>
              <div>4. Customer buys available products using balance.</div>
              <div>5. Withdrawal requests are reviewed manually for safety.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="container-page pb-16">
      <div class="grid gap-6 md:grid-cols-3">
        <div class="card p-6">
          <h3 class="text-xl font-semibold">Customer-first design</h3>
          <p class="mt-3 text-sm text-slate-600">A mobile-first interface that keeps actions simple for deposits, withdrawals, product purchases, and linked wallet management.</p>
        </div>
        <div class="card p-6">
          <h3 class="text-xl font-semibold">Operational control</h3>
          <p class="mt-3 text-sm text-slate-600">Manual approval for money movement keeps your team in control and reduces fraud risk in the early product stage.</p>
        </div>
        <div class="card p-6">
          <h3 class="text-xl font-semibold">Clear audit trail</h3>
          <p class="mt-3 text-sm text-slate-600">Every balance change is tracked through deposits, withdrawals, purchases, and transaction history.</p>
        </div>
      </div>
    </section>
  </div>
</template>
