import { Session } from '../../domain/entities/session.entity';

export interface SessionState {
  session: Session | null;
  loading: boolean;
  error: string | null;
}

export const initialSessionState: SessionState = {
  session: null,
  loading: false,
  error: null,
};
