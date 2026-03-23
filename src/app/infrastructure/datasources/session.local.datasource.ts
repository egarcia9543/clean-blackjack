import { delay, Observable, of } from "rxjs";
import { Session } from "../../domain/entities/session.entity";
import { SessionDatasource } from "./session.datasource";

export class SessionLocalDatasource extends SessionDatasource {
  createSession(): Observable<Session> {
    const newSession: Session = {
      id: Math.random().toString(36).substring(2, 15),
      players: [],
    };
    localStorage.setItem('blackjack-session', JSON.stringify(newSession));
    return of(newSession).pipe(delay(4000));
  }

  getSessionById(): Observable<Session | null> {
    return new Observable<Session | null>((subscriber) => {
      const session = localStorage.getItem("blackjack-session");
      if (session) {
        subscriber.next(JSON.parse(session));
      } else {
        subscriber.next(null);
      }
      subscriber.complete();
    });
  }
}
