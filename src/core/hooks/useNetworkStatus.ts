import { useState, useEffect } from 'react';
import * as Network from 'expo-network';
import { SyncWorker } from '../sync/SyncWorker';
import { logger } from '../logger';

export interface NetworkStatus {
  isOnline: boolean;
  type: string | null;
}

export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>({
    isOnline: true,
    type: null,
  });

  useEffect(() => {
    let wasOffline = false;

    async function checkNetwork() {
      try {
        const state = await Network.getNetworkStateAsync();
        const online = Boolean(state.isConnected && state.isInternetReachable !== false);

        setStatus({
          isOnline: online,
          type: state.type ? String(state.type) : null,
        });

        // Trigger SyncWorker when transitioning from offline -> online
        if (wasOffline && online) {
          logger.info('Network connection restored, triggering SyncWorker run');
          SyncWorker.run();
        }

        wasOffline = !online;
      } catch (err) {
        logger.warn('Failed to check network state', err);
      }
    }

    checkNetwork();
    const interval = setInterval(checkNetwork, 5000);

    return () => clearInterval(interval);
  }, []);

  return status;
}
