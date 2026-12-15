import { describe, it, expect, beforeEach } from "vitest";
import { setActivePinia, createPinia } from 'pinia';
import { mount } from "@vue/test-utils";
import UserDashboard from '@/components/UserDashboard.vue';

const settle = () => new Promise((resolve) => setTimeout(resolve, 60));

describe("UserDashboard.vue", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });

    it("Opens straight on the generator, with no sign-in step", () => {
        const wrapper = mount(UserDashboard);

        expect(wrapper.find('h1').text()).toBe('BCrypt hash generator');
        expect(wrapper.findComponent({ name: 'PasswordForm' }).exists()).toBe(true);
        expect(wrapper.findComponent({ name: 'PasswordTable' }).exists()).toBe(true);
    });

    it("A generated hash appears in the saved list", async () => {
        const wrapper = mount(UserDashboard);

        await wrapper.find('#context').setValue('GitHub');
        await wrapper.find('#password').setValue('Secret123');
        await wrapper.find('form').trigger('submit');
        await settle();

        expect(wrapper.find('[data-test="total"]').text()).toBe('1');
        expect(wrapper.findAll('li')).toHaveLength(1);
        expect(wrapper.find('li').text()).toContain('GitHub');
    });
});
