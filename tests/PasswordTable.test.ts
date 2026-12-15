import { describe, it, expect, beforeEach, vi } from "vitest";
import { setActivePinia, createPinia } from 'pinia';
import { mount, flushPromises } from "@vue/test-utils";
import PasswordTable from '@/components/PasswordTable.vue';
import { usePasswordStore } from '@/stores/passwordStore';

const generatePDF = vi.fn();
vi.mock('@/composables/usePDFGenerator', () => ({
    usePDFGenerator: () => ({ generatePDF }),
}));

function seed() {
    const store = usePasswordStore();
    store.addNewPassword({ context: 'GitHub', hash: '$2a$10$aaa', date: 'Mon Dec 14 2026' });
    store.addNewPassword({ context: 'Staging', hash: '$2a$10$bbb', date: 'Mon Dec 14 2026' });
    return store;
}

describe("PasswordTable.vue", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
        generatePDF.mockClear();
    });

    it("Shows an empty state without export controls", () => {
        const wrapper = mount(PasswordTable);

        expect(wrapper.text()).toContain('No hashes yet');
        expect(wrapper.find('[data-test="total"]').text()).toBe('0');
        expect(wrapper.text()).not.toContain('Export PDF');
    });

    it("Lists saved hashes with their total", () => {
        seed();
        const wrapper = mount(PasswordTable);

        expect(wrapper.findAll('li')).toHaveLength(2);
        expect(wrapper.find('[data-test="total"]').text()).toBe('2');
        expect(wrapper.text()).toContain('GitHub');
        expect(wrapper.text()).toContain('$2a$10$bbb');
    });

    it("Shows the newest hash first", () => {
        seed();
        const wrapper = mount(PasswordTable);

        expect(wrapper.findAll('li')[0].text()).toContain('Staging');
    });

    it("Deletes a single hash", async () => {
        const store = seed();
        const wrapper = mount(PasswordTable);

        await wrapper.find('button[aria-label="Delete hash for GitHub"]').trigger('click');

        expect(store.getPasswords).toHaveLength(1);
        expect(store.getPasswords[0].context).toBe('Staging');
    });

    it("Stores the name used on the PDF", async () => {
        const store = seed();
        const wrapper = mount(PasswordTable);

        await wrapper.find('#username').setValue('Kike');

        expect(store.getUsername).toBe('Kike');
    });

    it("Exports the list to PDF with the name", async () => {
        const store = seed();
        store.addUserName('Kike');
        const wrapper = mount(PasswordTable);

        const exportBtn = wrapper.findAll('button').find(b => b.text().includes('Export PDF'));
        expect(exportBtn?.attributes('type')).toBe('submit');
        await wrapper.find('form').trigger('submit');
        await flushPromises();

        expect(generatePDF).toHaveBeenCalledTimes(1);
        expect(generatePDF).toHaveBeenCalledWith('Kike', store.getPasswords);
    });

    it("Clears everything after confirmation", async () => {
        window.confirm = vi.fn(() => true);
        const store = seed();
        store.addUserName('Kike');
        const wrapper = mount(PasswordTable);

        const clearBtn = wrapper.findAll('button').find(b => b.text().includes('Clear all'));
        await clearBtn?.trigger('click');

        expect(window.confirm).toHaveBeenCalled();
        expect(store.getPasswords).toHaveLength(0);
        expect(store.getUsername).toBe('');
        expect(wrapper.text()).toContain('No hashes yet');
    });

    it("Keeps data when clearing is cancelled", async () => {
        window.confirm = vi.fn(() => false);
        const store = seed();
        const wrapper = mount(PasswordTable);

        const clearBtn = wrapper.findAll('button').find(b => b.text().includes('Clear all'));
        await clearBtn?.trigger('click');

        expect(store.getPasswords).toHaveLength(2);
    });
});
