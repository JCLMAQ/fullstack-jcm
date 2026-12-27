import {
  signalStoreFeature,
  EmptyFeatureResult,
  SignalStoreFeature,
  withComputed,
  withState,
} from '@ngrx/signals';
import { BusySlice, initialBusySlice } from './with-busy.slice';
import { computed, Signal } from '@angular/core';

export function withBusy(): SignalStoreFeature<
  EmptyFeatureResult,
  {
    state: BusySlice;
    props: {
      isIdle: Signal<boolean>;
    };
    methods: EmptyFeatureResult['methods'];
  }
>;
export function withBusy(): SignalStoreFeature {
  return signalStoreFeature(
    withState(initialBusySlice),
    withComputed((store) => ({
      isIdle: computed(() => !store.isBusy),
    })),
  );
}
