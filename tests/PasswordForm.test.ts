import { describe, it, expect, beforeEach } from "vitest";
import { setActivePinia, createPinia } from 'pinia';
import { mount } from "@vue/test-utils";
import { compareSync } from "bcrypt-ts";
import PasswordForm from '@/components/PasswordForm.vue';
import { usePasswordStore } from '@/stores/passwordStore';

// The form waits one paint before hashing so the loading state shows.
const settle = () => new Promise((resolve) => setTimeout(resolve, 60));

describe("PasswordForm.vue", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });

    it("Renders the label and password inputs inline", () => {
        const wrapper = mount(PasswordForm);

        expect(wrapper.find('#context').exists()).toBe(true);
        expect(wrapper.find('#password').attributes('type')).toBe('password');
        expect(wrapper.find('button[type="submit"]').text()).toContain('Generate hash');
    });

    it("Generates, saves and shows a valid bcrypt hash", async () => {
        const store = usePasswordStore();
        const wrapper = mount(PasswordForm);

        await wrapper.find('#context').setValue('Google');
        await wrapper.find('#password').setValue('Secret123');
        await wrapper.find('form').trigger('submit');
        await settle();

        expect(store.getPasswords).toHaveLength(1);
        const saved = store.getPasswords[0];
        expect(saved.context).toBe('Google');
        expect(saved.hash).not.toBe('Secret123');
        expect(compareSync('Secret123', saved.hash)).toBe(true);

        expect(wrapper.emitted('saved')?.[0]).toEqual([saved]);
        expect(wrapper.find('[data-test="latest-hash"]').text()).toBe(saved.hash);
    });

    it("Clears both fields after generating", async () => {
        const wrapper = mount(PasswordForm);

        await wrapper.find('#context').setValue('Site');
        await wrapper.find('#password').setValue('pw');
        await wrapper.find('form').trigger('submit');
        await settle();

        expect((wrapper.find('#context').element as HTMLInputElement).value).toBe('');
        expect((wrapper.find('#password').element as HTMLInputElement).value).toBe('');
    });

    it("Does nothing when a field is empty", async () => {
        const store = usePasswordStore();
        const wrapper = mount(PasswordForm);

        await wrapper.find('#context').setValue('   ');
        await wrapper.find('#password').setValue('pw');
        await wrapper.find('form').trigger('submit');
        await settle();

        expect(store.getPasswords).toHaveLength(0);
        expect(wrapper.emitted('saved')).toBeUndefined();
    });

    it("Toggles password visibility", async () => {
        const wrapper = mount(PasswordForm);
        const toggle = wrapper.find('button[aria-label="Show password"]');

        await toggle.trigger('click');

        expect(wrapper.find('#password').attributes('type')).toBe('text');
        expect(wrapper.find('button[aria-label="Hide password"]').attributes('aria-pressed')).toBe('true');
    });
});
