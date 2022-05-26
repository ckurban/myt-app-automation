import Page from './page';

class CheckboxPage extends Page {
    /**
     * define elements
     */
    get lastCheckbox() {
        return $('#checkboxes emailAddressInput:last-Child');
    }

    get firstCheckbox() {
        return $('#checkboxes emailAddressInput:first-Child');
    }

    /**
     * define or overwrite page methods
     */
    open() {
        super.open('checkboxes');
    }
}

export default new CheckboxPage();
