<script setup lang="ts">
import TheHeader from "@/components/layout/TheHeader.vue";
import TheFooter from "@/components/layout/TheFooter.vue";
import UserDashboard from "@/components/UserDashboard.vue";
</script>

<template>
  <div class="relative flex min-h-screen flex-col">
    <TheHeader />
    <UserDashboard />
    <TheFooter />
  </div>
</template>
