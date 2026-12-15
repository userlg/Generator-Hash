<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import useClipboard from "vue-clipboard3";
import { Check, Copy } from "lucide-vue-next";

const props = withDefaults(
  defineProps<{ value: string; label?: string; withText?: boolean }>(),
  { label: "Copy hash", withText: false },
);

const { toClipboard } = useClipboard();
const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

async function copy() {
  try {
    await toClipboard(props.value);
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied.value = false), 1800);
  } catch (e) {
    console.error(e);
  }
}

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <button
    type="button"
    :aria-label="withText ? undefined : copied ? 'Copied' : label"
    :title="label"
    class="press relative inline-flex items-center justify-center gap-2 rounded-lg"
    :class="[
      withText ? 'h-9 px-3 text-sm font-medium' : 'h-10 w-10',
      copied
        ? 'bg-green/10 text-green'
        : 'text-subtext-0 hover:bg-surface-0 hover:text-text',
    ]"
    @click="copy"
  >
    <span class="relative inline-flex h-[18px] w-[18px] items-center justify-center">
      <Transition name="swap">
        <Check v-if="copied" :size="18" :stroke-width="2.25" aria-hidden="true" />
        <Copy v-else :size="18" :stroke-width="2" aria-hidden="true" />
      </Transition>
    </span>
    <span v-if="withText">{{ copied ? "Copied" : "Copy" }}</span>
    <span class="sr-only" aria-live="polite">{{ copied ? "Copied to clipboard" : "" }}</span>
  </button>
</template>
