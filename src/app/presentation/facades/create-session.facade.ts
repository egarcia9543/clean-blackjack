import { inject, Injectable } from "@angular/core";
import { SessionStore } from "../../application/state/session.store";
import { SessionInjector } from "../../infrastructure/injector/session.injector";

@Injectable({providedIn: 'root'})
export class SessionFacade {
  private readonly store = inject(SessionStore);
  private readonly createSessionUseCase = SessionInjector.getInstance().getCreateSessionUseCase();

  create() {
    this.store.setLoading(true);
    this.createSessionUseCase.execute().subscribe({
      next: (session) => this.store.setSession(session),
      error: (error) => this.store.setError(error.message),
    });
  }
}
