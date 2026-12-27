import { withDevtools } from '@ngrx-toolkit/core';
import { signalStore } from '@ngrx/signals';
import { withAppAuthFeatures } from '../store-features/authentication-features/authentication.features';
import { withDictionariesFeatures } from '../store-features/dictionaries-features/dictionaries.features';

export const AppStore = signalStore(
  { providedIn: 'root' },
  withDevtools('AppStore'),
  withAppAuthFeatures(),
  withDictionariesFeatures(),
);
