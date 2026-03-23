import { Observable } from "rxjs";
import { Session } from "../../domain/entities/session.entity";

export abstract class SessionDatasource {
  abstract createSession(): Observable<Session>;
  abstract getSessionById(id: string): Observable<Session | null>;
}
