import { useEffect } from 'react';
import { authContainer } from '../../composition/AuthContainer';
import { useAuthStore } from '../stores/authStore';
import { useSessionStore } from '../stores/sessionStore';
import { AuthStatus } from '../../domain/enums/AuthStatus';

export function useAuthListener() {
  const setUser = useAuthStore((s) => s.setUser);
  const setStatus = useAuthStore((s) => s.setStatus);
  const setSession = useSessionStore((s) => s.setSession);

  useEffect(() => {
    const unsubscribe = authContainer.sessionRepository.subscribeToAuthChanges((session) => {
      if (session) {
        setSession(session);
        setUser(session.user);
        setStatus(AuthStatus.AUTHENTICATED);
      } else {
        setSession(null);
        setUser(null);
        setStatus(AuthStatus.UNAUTHENTICATED);
      }
    });

    return () => unsubscribe();
  }, [setUser, setStatus, setSession]);
}
