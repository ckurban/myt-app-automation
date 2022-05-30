echo BROWSERSTACK_HAYUSER=$BROWSERSTACK_HAYUSER | tee -a .env.development .env.staging
echo BROWSERSTACK_HAYKEY=$BROWSERSTACK_HAYKEY | tee -a .env.development .env.staging
echo TAG=$TAG | tee -a .env.development .env.staging
echo DEVICE_NAME=$DEVICE_NAME | tee -a .env.development .env.staging
echo PLATFORM_VERSION=$PLATFORM_VERSION | tee -a .env.development .env.staging


# .env.development
echo APP_BS_URL=$APP_INT >> .env.development


# .env.staging
echo APP_BS_URL=$APP_STAGING >> .env.staging
