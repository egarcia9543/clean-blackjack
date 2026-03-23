import { Observable } from "rxjs";
import { Session } from "../entities/session.entity";

export abstract class SessionRepository {
  abstract createSession(): Observable<Session>;
  abstract getSessionById(id: string): Observable<Session | null>;
}
