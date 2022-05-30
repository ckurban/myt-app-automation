import NativeAlert from '../utils/native/NativeAlert';
import Picker from '../utils/native/Picker';
import {getTextOfElement} from '../utils/helper';
import AppScreen from './app.screen';

const SELECTORS = {
    FORMS_SCREEN: '~Forms-screen',
    INPUT_TEXT: '~emailAddressInput-text-result',
    SWITCH: '~switch',
    SWITCH_TEXT: '~switch-text',
    DROP_DOWN: '~select-Dropdown',
    ACTIVE_BUTTON: '~button-Active',
    IN_ACTIVE_BUTTON: '~button-Inactive',
};

class FormsScreen extends AppScreen {
    constructor() {
        super(SELECTORS.FORMS_SCREEN);
    }

    get inputTextResult() {
        return $(SELECTORS.INPUT_TEXT);
    }

    get switch() {
        return $(SELECTORS.SWITCH);
    }

    get switchText() {
        return $(SELECTORS.SWITCH_TEXT);
    }

    get dropDown() {
        return $(SELECTORS.DROP_DOWN);
    }

    get picker() {
        return Picker;
    }

    get activeButton() {
        return $(SELECTORS.ACTIVE_BUTTON);
    }

    get inActiveButton() {
        return $(SELECTORS.IN_ACTIVE_BUTTON);
    }

    get alert() {
        return NativeAlert;
    }

    /**
     * Return if the switch is active or not active for iOS / Android
     * For Android the switch is `ON|OFF`, for iOS '1|0'
     *
     * @return {boolean}
     */
    isSwitchActive() {
        const active = driver.isAndroid ? 'ON' : '1';

        return this.switch.getText() === active;
    }

    /**
     * Get the text of the drop down component
     *
     * @return {string}
     */
    getDropDownText() {
        return getTextOfElement($(SELECTORS.DROP_DOWN));
    }
}

export default new FormsScreen();
