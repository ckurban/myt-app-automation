import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        ADD_CAR_SCREEN:
            "id=app.mytoyota.toyota.com.mytoyota:id/action_bar_root",
        ADD_CAR_BUTTON: "id=app.mytoyota.toyota.com.mytoyota:id/addCar_image",
        ADD_CAR_BOTTOM_NAVIGATION:
            '(//androidx.appcompat.widget.LinearLayoutCompat[@resource-id="app.mytoyota.toyota.com.mytoyota:id/BottomNavigation_Container"])[1]',
        ADD_CAR_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationOptions_Title",
        ADD_CAR_DESCRIPTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationOptions_Desc",
        ADD_CAR_CLOSE_ICON:
            "id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_closeIcon",
        ADD_CAR_LICENSE_PLATE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationOptions_LicensePlateBtn",
        ADD_CAR_VIN_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationOptions_VinBtn",
        ADD_CAR_QR_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationOptions_QrBtn",
        ADD_CAR_VIN_REGISTRATION_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationCarManually_Title",
        ADD_CAR_VIN_REGISTRATION_DESCRIPTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationCarManually_Desc",
        ADD_CAR_VIN_REGISTRATION_INPUT:
            "id=app.mytoyota.toyota.com.mytoyota:id/SPinView_PinLayout",
        ADD_CAR_VIN_REGISTRATION_FIND_CAR_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/RegistrationCarManually_AgreeButton",
        ADD_CAR_FOUND_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarFound_Title",
        ADD_CAR_FOUND_DESCRIPTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarFound_Desc",
        ADD_CAR_FOUND_VEHICLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarFound_Container",
        ADD_CAR_FOUND_CONFIRM_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarFound_VerifyButton",
        ADD_CAR_FOUND_CANCEL_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarFound_MistakeButton"
    },
    IOS: {
        ADD_CAR_SCREEN: "id=MyServices_Toyota.VehiclesRootView",
        ADD_CAR_BUTTON: "id=AddCar",
        ADD_CAR_BOTTOM_NAVIGATION: "id=	TabBar.Button.0",
        ADD_CAR_TITLE: "id=RegisterCar.TitleLabel",
        ADD_CAR_DESCRIPTION: "id=RegisterCar.DescriptionLabel",
        ADD_CAR_CLOSE_ICON: "id=NavigationBar.RightBarButtonItem",
        ADD_CAR_LICENSE_PLATE_BUTTON: "id=RegisterCar.licensePlate",
        ADD_CAR_VIN_BUTTON: "id=RegisterCar.manualVinEntry",
        ADD_CAR_QR_BUTTON: "id=RegisterCar.scanQR",
        ADD_CAR_VIN_REGISTRATION_TITLE: "id=RegisterCar.Vin.TitleLabel",
        ADD_CAR_VIN_REGISTRATION_DESCRIPTION:
            "id=RegisterCar.Vin.DescriptionLabel",
        ADD_CAR_VIN_REGISTRATION_INPUT: "id=RegisterCar.Vin.PinInput.0",
        ADD_CAR_VIN_REGISTRATION_FIND_CAR_BUTTON:
            "id=RegisterCar.Vin.SearchButton",
        ADD_CAR_FOUND_TITLE: "id=RegisterCar.Found.TitleLabel",
        ADD_CAR_FOUND_DESCRIPTION: "id=RegisterCar.Found.DescriptionLabel",
        ADD_CAR_FOUND_VEHICLE: "id=RegisterCar.VehicleView",
        ADD_CAR_FOUND_CONFIRM_BUTTON: "id=RegisterCar.Found.ConfirmButton",
        ADD_CAR_FOUND_CANCEL_BUTTON: "id=RegisterCar.Found.CancelButton",
        ADD_CAR_FOUND_TC_BUTTON: "id=BaseInitialActivationScreen.FindButton",
        ADD_CAR_FOUND_TC_SKIP_BUTTON:
            "id=BaseInitialActivationScreen.SkipButton"
    }
};
// RegisterCar.Vin.Input

const OS = driver.isAndroid ? "ANDROID" : "IOS";
class AddCarScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].ADD_CAR_SCREEN);
    }

    get addCarButton() {
        return $(SELECTORS[OS].ADD_CAR_BUTTON);
    }

    get addCarBottomNavigation() {
        return $(SELECTORS[OS].ADD_CAR_BOTTOM_NAVIGATION);
    }

    get addCarTitle() {
        return $(SELECTORS[OS].ADD_CAR_TITLE);
    }

    get addCarVinButton() {
        return $(SELECTORS[OS].ADD_CAR_VIN_BUTTON);
    }

    get addCarVinRegistrationTitle() {
        return $(SELECTORS[OS].ADD_CAR_VIN_REGISTRATION_TITLE);
    }

    get addCarVinRegistrationInput() {
        return $(SELECTORS[OS].ADD_CAR_VIN_REGISTRATION_INPUT);
    }

    get addCarVinRegistrationButton() {
        return $(SELECTORS[OS].ADD_CAR_VIN_REGISTRATION_FIND_CAR_BUTTON);
    }

    get addCarFoundTitle() {
        return $(SELECTORS[OS].ADD_CAR_FOUND_TITLE);
    }

    get addCarFoundDescription() {
        return $(SELECTORS[OS].ADD_CAR_FOUND_DESCRIPTION);
    }

    get addCarFoundVehicle() {
        return $(SELECTORS[OS].ADD_CAR_FOUND_VEHICLE);
    }

    get addCarFoundConfirmationButton() {
        return $(SELECTORS[OS].ADD_CAR_FOUND_CONFIRM_BUTTON);
    }

    get addCarFoundTAndCButton() {
        return $(SELECTORS[OS].ADD_CAR_FOUND_TC_BUTTON);
    }

    get addCarFoundTAndCSkipButton() {
        return $(SELECTORS[OS].ADD_CAR_FOUND_TC_SKIP_BUTTON);
    }
}

export default new AddCarScreen();
