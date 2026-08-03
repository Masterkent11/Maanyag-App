import { AppState, AppStateStatus } from 'react-native';
import { SyncWorker } from './SyncWorker';
import { logger } from '../logger';

export function initializeSyncTrigger(): () => void {
  let currentAppState = AppState.currentState;

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (
      (currentAppState === 'background' || currentAppState === 'inactive') &&
      nextAppState === 'active'
    ) {
      logger.info('App transitioned to active state, triggering background SyncWorker run');
      SyncWorker.run();
    }
    currentAppState = nextAppState;
  };

  const subscription = AppState.addEventListener('change', handleAppStateChange);

  return () => {
    subscription.remove();
  };
}
