import { useState, useEffect, useCallback } from 'react';
import { PermissionsManager } from '../../../core/permissions';

export interface UseCameraPermissionResult {
  hasPermission: boolean | null;
  requestPermission: () => Promise<boolean>;
}

export function useCameraPermission(): UseCameraPermissionResult {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;
    PermissionsManager.checkPermissions().then((status) => {
      if (isMounted) {
        setHasPermission(status.camera);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    const granted = await PermissionsManager.requestCameraPermission();
    setHasPermission(granted);
    return granted;
  }, []);

  return {
    hasPermission,
    requestPermission,
  };
}
