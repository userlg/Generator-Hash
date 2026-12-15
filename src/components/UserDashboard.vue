<script setup lang="ts">
import PasswordForm from "@/components/PasswordForm.vue";
import PasswordTable from "@/components/PasswordTable.vue";
</script>

<template>
  <main id="main" class="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
    <div class="max-w-2xl pb-8 pt-4 sm:pt-8">
      <h1 class="text-balance text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        BCrypt hash generator
      </h1>
      <p class="mt-3 text-pretty text-base leading-relaxed text-subtext-0">
        Turn a password into a bcrypt hash, copy it, and keep a local list you can
        export as a PDF. Everything runs in your browser.
      </p>
    </div>

    <div class="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
      <div class="lg:sticky lg:top-6">
        <PasswordForm />
      </div>
      <PasswordTable />
    </div>
  </main>
</template>
