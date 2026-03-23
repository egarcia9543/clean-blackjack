import { CreateSessionUseCase } from "../../application/use-cases/create-session.usecase";
import { SessionRepository } from "../../domain/repositories/session.repository";
import { SessionDatasource } from "../datasources/session.datasource";
import { SessionLocalDatasource } from "../datasources/session.local.datasource";
import { SessionRepositoryImp } from "../repositories/session.repository.imp";

export class SessionInjector {
  private static instance: SessionInjector;
  private readonly sessionRepository: SessionRepository
  private createSessionUseCase!: CreateSessionUseCase

  constructor() {
    const sessionDatasource: SessionDatasource = new SessionLocalDatasource();
    this.sessionRepository = new SessionRepositoryImp(sessionDatasource);
  }

  static getInstance(): SessionInjector {
    SessionInjector.instance ??= new SessionInjector();
    return SessionInjector.instance;
  }

  getCreateSessionUseCase() {
    this.createSessionUseCase ??= new CreateSessionUseCase(this.sessionRepository);
    return this.createSessionUseCase;
  }
}
