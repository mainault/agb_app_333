import * as Application from 'expo-application';
import Constants from 'expo-constants';

/** Renvoie la version du projet en développement et celle du binaire en release. */
export function getAppVersion(): string {
  const configVersion = Constants.expoConfig?.version ?? '0.0.0';

  if (__DEV__) {
    return configVersion;
  }

  return Application.nativeApplicationVersion ?? configVersion;
}