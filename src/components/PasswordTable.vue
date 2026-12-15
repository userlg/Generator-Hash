<script setup lang="ts">
import { computed, ref } from "vue";
import { FileDown, History, Trash2 } from "lucide-vue-next";
import { usePasswordStore } from "@/stores/passwordStore";
import BaseButton from "@/components/ui/BaseButton.vue";
import BaseInput from "@/components/ui/BaseInput.vue";
import CopyButton from "@/components/ui/CopyButton.vue";

const store = usePasswordStore();
const exporting = ref(false);

const passwords = computed(() => store.getPasswords);
// Newest first; keep the store index for deleting.
const rows = computed(() =>
  passwords.value.map((item, index) => ({ item, index })).reverse(),
);
const total = computed(() => store.getTotalElementsPasswordsArray());

const reportName = computed({
  get: () => store.getUsername,
  set: (value: string) => store.changeUserName(value),
});

function handleDelete(index: number) {
  store.deletePasswordOfArray(index);
}

// pdf-lib is large, so it is only downloaded when someone exports.
async function handlePDF() {
  if (exporting.value) return;
  exporting.value = true;
  try {
    const { usePDFGenerator } = await import("@/composables/usePDFGenerator");
    await usePDFGenerator().generatePDF(store.getUsername.trim(), passwords.value);
  } finally {
    exporting.value = false;
  }
}

function handleClearAll() {
  if (confirm("Delete all saved hashes from this browser? This cannot be undone.")) {
    store.resetAll();
  }
}
</script>

<template>
  <section
    aria-labelledby="history-title"
    class="flex flex-col rounded-2xl border border-surface-0 bg-base/60"
  >
    <header class="flex items-center justify-between gap-3 px-5 pb-3 pt-5 sm:px-6">
      <h2 id="history-title" class="flex items-center gap-2 text-base font-semibold text-text">
        <History :size="18" :stroke-width="2" class="text-blue" aria-hidden="true" />
        Saved hashes
        <span
          data-test="total"
          class="ml-1 rounded-md bg-surface-0 px-1.5 py-0.5 text-xs font-medium tabular-nums text-subtext-1"
          >{{ total }}</span
        >
      </h2>
      <p class="hidden text-xs text-overlay-2 sm:block">Stored in this browser only</p>
    </header>

    <!-- Empty state -->
    <div
      v-if="total === 0"
      class="mx-5 mb-5 flex flex-col items-center gap-2 rounded-xl border border-dashed border-surface-1 px-6 py-10 text-center sm:mx-6 sm:mb-6"
    >
      <p class="text-sm font-medium text-subtext-1">No hashes yet</p>
      <p class="max-w-xs text-sm text-overlay-2">
        Hashes you generate appear here, ready to copy or export as a PDF.
      </p>
    </div>

    <template v-else>
      <TransitionGroup tag="ul" name="row" class="divide-y divide-surface-0 border-y border-surface-0">
        <li
          v-for="{ item, index } in rows"
          :key="item.hash"
          class="flex items-start gap-3 px-5 py-3.5 sm:px-6"
        >
          <div class="min-w-0 flex-1">
            <div class="flex items-baseline justify-between gap-3">
              <p class="truncate text-sm font-medium text-text">{{ item.context }}</p>
              <p class="shrink-0 text-xs tabular-nums text-overlay-2">{{ item.date }}</p>
            </div>
            <code class="mt-1 block break-all font-mono text-[0.78rem] leading-relaxed text-subtext-0">{{
              item.hash
            }}</code>
          </div>
          <div class="-mr-2 flex shrink-0 items-center">
            <CopyButton :value="item.hash" :label="`Copy hash for ${item.context}`" />
            <button
              type="button"
              class="press inline-flex h-10 w-10 items-center justify-center rounded-lg text-subtext-0 hover:bg-red/10 hover:text-red"
              :aria-label="`Delete hash for ${item.context}`"
              title="Delete"
              @click="handleDelete(index)"
            >
              <Trash2 :size="18" :stroke-width="2" aria-hidden="true" />
            </button>
          </div>
        </li>
      </TransitionGroup>

      <!-- Export -->
      <form
        class="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-end sm:px-6"
        @submit.prevent="handlePDF"
      >
        <div class="sm:flex-1">
          <BaseInput
            id="username"
            v-model="reportName"
            label="Name on the PDF"
            placeholder="Optional"
            autocomplete="name"
          />
        </div>
        <div class="flex gap-2">
          <BaseButton type="submit" variant="secondary" :loading="exporting" class="flex-1 sm:flex-none">
            <FileDown v-if="!exporting" :size="18" :stroke-width="2" aria-hidden="true" />
            Export PDF
          </BaseButton>
          <BaseButton variant="danger" @click="handleClearAll">
            Clear all
          </BaseButton>
        </div>
      </form>
    </template>
  </section>
</template>
