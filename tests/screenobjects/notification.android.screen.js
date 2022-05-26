import AppScreen from './app.screen';

const SELECTORS = {
    NOTIFICATION_PANEL: '~com.android.systemui:id/notification_panel',
    NOTIFICATION: `(//android.widget.FrameLayout[@resource-id ='android:id/status_bar_latest_event_content'])`,
    NOTIFICATION_HEADER: `//android.view.ViewGroup[@resource-id='android:id/notification_header']`,
    NOTIFICATION_HEADER_APP_NAME: `//android.widget.TextView[@resource-id='android:id/app_name_text']`, // Hay
    NOTIFICATION_HEADER_TIME: `//android.widget.TextView[@resource-id='android:id/time']`, // 23 minutes ago
    NOTIFICATION_MAIN: `//android.widget.LinearLayout[@resource-id='android:id/notification_main_column']`,
    NOTIFICATION_MAIN_TITLE: `//android.widget.TextView[@resource-id='android:id/title']`, // Money Received
    NOTIFICATION_MAIN_TEXT: `//android.widget.TextView[@resource-id='android:id/text']`, // $1.00 received into your account from Postman. Balance: $52.00

};

class AndroidNotification extends AppScreen {
    constructor() {
        super(SELECTORS.NOTIFICATION_PANEL);
    }

    get notifications() {
        return $$(SELECTORS.NOTIFICATION);
    }

    get lastNotification() {
        return $(`${SELECTORS.NOTIFICATION}[1]`);
    }

    get lastNotificationAppName() {
        return this.lastNotification.$(`${SELECTORS.NOTIFICATION_HEADER}${SELECTORS.NOTIFICATION_HEADER_APP_NAME}`);
    }

    get lastNotificationTime() {
        return this.lastNotification.$(`${SELECTORS.NOTIFICATION_HEADER}${SELECTORS.NOTIFICATION_HEADER_TIME}`);
    }

    get lastNotificationTitle() {
        return this.lastNotification.$(`${SELECTORS.NOTIFICATION_MAIN}${SELECTORS.NOTIFICATION_MAIN_TITLE}`);
    }

    get lastNotificationText() {
        return this.lastNotification.$(`${SELECTORS.NOTIFICATION_MAIN}${SELECTORS.NOTIFICATION_MAIN_TEXT}`);
    }

    notificationAppName(element) {
        return element.$(`${SELECTORS.NOTIFICATION_HEADER}${SELECTORS.NOTIFICATION_HEADER_APP_NAME}`);
    }

    notificationTime(element) {
        return element.$(`${SELECTORS.NOTIFICATION_HEADER}${SELECTORS.NOTIFICATION_HEADER_TIME}`);
    }

    notificationTitle(element) {
        return element.$(`${SELECTORS.NOTIFICATION_MAIN}${SELECTORS.NOTIFICATION_MAIN_TITLE}`);
    }

    notificationText(element) {
        return element.$(`${SELECTORS.NOTIFICATION_MAIN}${SELECTORS.NOTIFICATION_MAIN_TEXT}`);
    }
}

export default new AndroidNotification();
