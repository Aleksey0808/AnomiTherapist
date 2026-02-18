import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { NativeRouter } from "react-router-native";
import "moment";
import "moment/locale/uk";

import { store, persistor } from "./src/redux/store.ts";
import MainApp from "./src/MainApp.js";
import { Loader } from "./src/components/Loader/Loader";
import Toast, { ToastConfig } from "react-native-toast-message";
import { toastConfig } from "./src/helpers/toast/toastConfig";
import { initLocalization } from "./src/localization/index.js";
import "intl-pluralrules";
import "react-native-devsettings";
import { NativeModules } from "react-native";
import * as Sentry from "@sentry/react-native";
import { Config } from "./src/config.ts";

Sentry.init({
  dsn: Config.Sentry,
  // Set tracesSampleRate to 1.0 to capture 100% of transactions for tracing.
  // We recommend adjusting this value in production.
  tracesSampleRate: 1.0,
  _experiments: {
    // profilesSampleRate is relative to tracesSampleRate.
    // Here, we'll capture profiles for 100% of transactions.
    profilesSampleRate: 1.0,
  },
});

initLocalization();

function App() {
  // NativeModules.DevSettings.setIsDebuggingRemotely(false);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <NativeRouter>
          <MainApp />
          <Toast config={toastConfig as ToastConfig} />
          <Loader />
        </NativeRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
