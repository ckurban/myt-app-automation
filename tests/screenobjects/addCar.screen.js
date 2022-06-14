import AppScreen from './app.screen';

const SELECTORS = {
    ADD_CAR_SCREEN: 'id=app.mytoyota.toyota.com.mytoyota:id/action_bar_root',
    ADD_CAR_BUTTON: 'id=app.mytoyota.toyota.com.mytoyota:id/addCar_image',
    ADD_CAR_BOTTOM_NAVIGATION: '(//androidx.appcompat.widget.LinearLayoutCompat[@resource-id="app.mytoyota.toyota.com.mytoyota:id/BottomNavigation_Container"])[1]'
};

class AddCarScreen extends AppScreen {
    constructor () {
        super(SELECTORS.ADD_CAR_SCREEN);
    }

    get addCarButton () {
        return $(SELECTORS.ADD_CAR_BUTTON);
    }

    get addCarBottomNavigation () {
        return $(SELECTORS.ADD_CAR_BOTTOM_NAVIGATION);
    }

}

export default new AddCarScreen();
