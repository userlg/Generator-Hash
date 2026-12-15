<script setup lang="ts">
import { reactive, ref } from "vue";
import { Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-vue-next";
import { usePasswordStore } from "@/stores/passwordStore";
import generateHashData from "@/security/bcrypt";
import type Password from "@/interfaces/password";
import BaseInput from "@/components/ui/BaseInput.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
import CopyButton from "@/components/ui/CopyButton.vue";

const emit = defineEmits<{ (e: "saved", value: Password): void }>();

const store = usePasswordStore();

const form = reactive({ context: "", rawPassword: "" });
const showPassword = ref(false);
const generating = ref(false);
const latest = ref<Password | null>(null);
const contextInput = ref<InstanceType<typeof BaseInput> | null>(null);

// Let the button paint its loading state before bcrypt blocks the thread.
const nextPaint = () => new Promise((resolve) => setTimeout(resolve, 30));

async function handleSave() {
  if (!form.context.trim() || !form.rawPassword || generating.value) return;

  generating.value = true;
  await nextPaint();

  const newPassword: Password = {
    context: form.context.trim(),
    date: new Date().toDateString(),
    hash: generateHashData(form.rawPassword),
  };

  store.addNewPassword(newPassword);
  latest.value = newPassword;

  form.context = "";
  form.rawPassword = "";
  showPassword.value = false;
  generating.value = false;
  emit("saved", newPassword);
  contextInput.value?.focus();
}
</script>

<template>
  <section
    aria-labelledby="generator-title"
    class="rounded-2xl border border-surface-0 bg-base/80 p-5 shadow-[0_12px_40px_-12px_rgb(0_0_0_/_0.6)] sm:p-6"
  >
    <h2 id="generator-title" class="flex items-center gap-2 text-base font-semibold text-text">
      <KeyRound :size="18" :stroke-width="2" class="text-mauve" aria-hidden="true" />
      New hash
    </h2>

    <form class="mt-5 flex flex-col gap-4" @submit.prevent="handleSave">
      <BaseInput
        id="context"
        ref="contextInput"
        v-model="form.context"
        label="Label"
        placeholder="e.g. GitHub, staging DB"
        hint="Only to recognise the hash later."
        required
      />

      <BaseInput
        id="password"
        v-model="form.rawPassword"
        label="Password"
        :type="showPassword ? 'text' : 'password'"
        placeholder="Password to hash"
        autocomplete="new-password"
        required
      >
        <template #trailing>
          <button
            type="button"
            class="press inline-flex h-9 w-9 items-center justify-center rounded-lg text-subtext-0 hover:bg-surface-0 hover:text-text"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
            :aria-pressed="showPassword"
            @click="showPassword = !showPassword"
          >
            <EyeOff v-if="showPassword" :size="18" :stroke-width="2" aria-hidden="true" />
            <Eye v-else :size="18" :stroke-width="2" aria-hidden="true" />
          </button>
        </template>
      </BaseInput>

      <BaseButton type="submit" size="lg" :loading="generating" class="mt-1 w-full">
        {{ generating ? "Generating…" : "Generate hash" }}
      </BaseButton>
    </form>

    <Transition name="reveal">
      <div
        v-if="latest"
        :key="latest.hash"
        class="mt-5 rounded-xl border border-surface-0 bg-mantle p-4"
        aria-live="polite"
      >
        <div class="flex items-center justify-between gap-3">
          <p class="flex min-w-0 items-center gap-2 text-sm text-subtext-1">
            <ShieldCheck :size="16" :stroke-width="2" class="shrink-0 text-green" aria-hidden="true" />
            <span class="truncate">
              Saved <span class="font-medium text-text">{{ latest.context }}</span>
            </span>
          </p>
          <CopyButton :value="latest.hash" with-text />
        </div>
        <code
          data-test="latest-hash"
          class="mt-3 block break-all font-mono text-[0.8rem] leading-relaxed text-blue"
          >{{ latest.hash }}</code
        >
      </div>
    </Transition>

    <p class="mt-5 text-xs leading-relaxed text-overlay-2">
      bcrypt, cost 10. Hashing runs in your browser; the password is never sent
      or stored.
    </p>
  </section>
</template>
