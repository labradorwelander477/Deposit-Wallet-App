<template>
  <nav class="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white md:hidden">
    <div class="grid grid-cols-4">
      <RouterLink to="/" class="px-3 py-3 text-center text-sm font-medium text-slate-600">Home</RouterLink>
      <RouterLink to="/products" class="px-3 py-3 text-center text-sm font-medium text-slate-600">Products</RouterLink>
      <RouterLink to="/wallet" class="px-3 py-3 text-center text-sm font-medium text-slate-600">Wallet</RouterLink>
      <RouterLink to="/admin" class="px-3 py-3 text-center text-sm font-medium text-slate-600">Admin</RouterLink>
    </div>
  </nav>
</template>
