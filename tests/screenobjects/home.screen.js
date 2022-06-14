import AppScreen from './app.screen';

const SELECTORS = {
    HOME_SCREEN: 'id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_indicator',
    LOCATION_PERMISSION: 'id=com.android.permissioncontroller:id/permission_allow_foreground_only_button',
    CLOSE_BUTTON:'id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_closeIcon'
};

class HomeScreen extends AppScreen {
    constructor () {
        super(SELECTORS.HOME_SCREEN);
    }

    get allowLocationPermissionButton () {
        return $(SELECTORS.LOCATION_PERMISSION);
    }

    get closeButton () {
        return $(SELECTORS.CLOSE_BUTTON);
    }

}

export default new HomeScreen();
