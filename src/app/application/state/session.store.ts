import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { Session } from '../../domain/entities/session.entity';
import { initialSessionState } from './session.state';
import { withLocalStorage } from './with-local-storage.feature';

export const SessionStore = signalStore(
  { providedIn: 'root' },
  withState(initialSessionState),
  withLocalStorage('blackjack-session'),
  withMethods((store) => ({
    setLoading(loading: boolean): void {
      patchState(store, { loading });
    },
    setSession(session: Session): void {
      patchState(store, { session, loading: false });
    },
    setError(error: string): void {
      patchState(store, { error, loading: false });
    },
  }))
);
