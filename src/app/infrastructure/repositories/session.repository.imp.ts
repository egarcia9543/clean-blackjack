import { Observable } from "rxjs";
import { Session } from "../../domain/entities/session.entity";
import { SessionRepository } from "../../domain/repositories/session.repository";

export class SessionRepositoryImp extends SessionRepository {
  constructor(private readonly sessionRepository: SessionRepository) {
    super();
  }

  override createSession(): Observable<Session> {
    return this.sessionRepository.createSession();
  }

  override getSessionById(id: string): Observable<Session | null> {
    return this.sessionRepository.getSessionById(id);
  }
}
