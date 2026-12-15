<script setup lang="ts">
import { computed, ref } from "vue";

interface Props {
  id: string;
  modelValue: string | number;
  label?: string;
  hint?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  autocomplete?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: "text",
  required: false,
  placeholder: "",
  autocomplete: "off",
});

const emit = defineEmits<{ (e: "update:modelValue", value: string): void }>();

const value = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", String(v)),
});

const input = ref<HTMLInputElement | null>(null);
defineExpose({ focus: () => input.value?.focus() });
</script>

<template>
  <div class="flex w-full flex-col gap-1.5">
    <label v-if="label" :for="id" class="text-sm font-medium text-subtext-1">
      {{ label }}
    </label>
    <div class="relative">
      <input
        :id="id"
        ref="input"
        v-model="value"
        :type="type"
        :required="required"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :aria-describedby="hint ? `${id}-hint` : undefined"
        spellcheck="false"
        class="h-11 w-full rounded-xl border border-surface-0 bg-mantle px-3.5 text-[0.95rem] text-text placeholder:text-overlay-1 transition-[border-color,box-shadow] duration-150 hover:border-surface-1 focus:border-mauve focus:shadow-[0_0_0_3px_rgb(203_166_247_/_0.18)] focus:outline-none"
        :class="$slots.trailing ? 'pr-11' : ''"
      />
      <div
        v-if="$slots.trailing"
        class="absolute inset-y-0 right-1 flex items-center"
      >
        <slot name="trailing" />
      </div>
    </div>
    <p v-if="hint" :id="`${id}-hint`" class="text-xs text-overlay-2">
      {{ hint }}
    </p>
  </div>
</template>
