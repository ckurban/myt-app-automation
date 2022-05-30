function SelectRandomAndroidDevice(androidVersion) {
    let caseDevice = String(androidVersion);
    let devices;
    switch (caseDevice) {
        case '11.0':
            devices = ['Google Pixel 4'];
            return devices[Math.floor(Math.random() * devices.length)];
        case '10.0':
            devices = [
                'Samsung Galaxy S20',
                'Samsung Galaxy S20 Plus',
                'Samsung Galaxy S20 Ultra',
                'Samsung Galaxy Note 20',
                'Galaxy Note 20 Ultra',
                'Samsung Galaxy A51',
                'Samsung Galaxy A11',
                'Google Pixel 4 XL',
                'Google Pixel 4',
                'Google Pixel 3',
                'OnePlus 8',
                'OnePlus 7T'
            ];
            return devices[Math.floor(Math.random() * devices.length)];
        case '9.0':
            devices = [
                'Samsung Galaxy S9 Plus',
                'Samsung Galaxy S8 Plus',
                'Samsung Galaxy S10e',
                'Samsung Galaxy S10 Plus',
                'Samsung Galaxy S10',
                'Samsung Galaxy Note 10 Plus',
                'Samsung Galaxy Note 10',
                'Samsung Galaxy A10',
                'Google Pixel 3a XL',
                'Google Pixel 3a',
                'Google Pixel 3 XL',
                'Google Pixel 3',
                'Google Pixel 2',
                'OnePlus 7',
                'OnePlus 6T',
                'Xiaomi Redmi Note 8',
                'Xiaomi Redmi Note 7'
            ];
            return devices[Math.floor(Math.random() * devices.length)];
        case '8.0':
            devices = [
                'Samsung Galaxy S9 Plus',
                'Samsung Galaxy S9',
                'Google Pixel 2',
                'Google Pixel'
            ];
            return devices[Math.floor(Math.random() * devices.length)];
        case '8.1':
            devices = [
                'Samsung Galaxy Note 9',
                'Samsung Galaxy J7 Prime'
            ];
            return devices[Math.floor(Math.random() * devices.length)];
        case '7.0':
            devices = [
                'Samsung Galaxy S8 Plus',
                'Samsung Galaxy S8'
            ];
            return devices[Math.floor(Math.random() * devices.length)];
        case '7.1':
            devices = [
                'Samsung Galaxy Note 8',
                'Samsung Galaxy A8',
                'Google Pixel'
            ];
            return devices[Math.floor(Math.random() * devices.length)];
    }
}

module.exports = {SelectRandomAndroidDevice};
