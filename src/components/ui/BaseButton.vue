<script setup lang="ts">
import { computed } from "vue";

interface Props {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "md" | "lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  type: "button",
  disabled: false,
  loading: false,
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case "secondary":
      return "bg-surface-0 text-text border border-surface-1 hover:bg-surface-1 hover:border-surface-2";
    case "ghost":
      return "bg-transparent text-subtext-0 hover:text-text hover:bg-surface-0";
    case "danger":
      return "bg-transparent text-red border border-red/30 hover:bg-red/10 hover:border-red/50";
    default:
      return "bg-mauve text-crust font-semibold hover:bg-[#d7baf9]";
  }
});

const sizeClasses = computed(() =>
  props.size === "lg" ? "h-12 px-5 text-[0.95rem]" : "h-10 px-4 text-sm",
);
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled || props.loading"
    :aria-busy="props.loading || undefined"
    class="press inline-flex items-center justify-center gap-2 rounded-xl font-medium select-none disabled:cursor-not-allowed disabled:opacity-60"
    :class="[variantClasses, sizeClasses]"
  >
    <svg
      v-if="loading"
      class="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.25" stroke-width="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    <slot />
  </button>
</template>
