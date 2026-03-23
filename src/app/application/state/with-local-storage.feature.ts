import { effect } from '@angular/core';
import { getState, patchState, signalStoreFeature, withHooks } from '@ngrx/signals';

export function withLocalStorage<T extends object>(key: string) {
  return signalStoreFeature(
    withHooks({
      onInit(store) {
        const saved = localStorage.getItem(key);
        if (saved) {
          patchState(store, JSON.parse(saved));
        }

        effect(() => {
          localStorage.setItem(key, JSON.stringify(getState(store)));
        });
      },
    })
  );
}
