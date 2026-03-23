import { SessionRepository } from "../../domain/repositories/session.repository";

export class CreateSessionUseCase {
  constructor(private sessionRepository: SessionRepository) {}

  execute() {
    return this.sessionRepository.createSession();
  }
}
