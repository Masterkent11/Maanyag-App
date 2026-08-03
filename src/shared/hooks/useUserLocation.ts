import { useState, useEffect, useCallback } from 'react';
import {
  LocationService,
  UserLocation,
  DEFAULT_LOCATION,
} from '../services/locationService';

export function useUserLocation() {
  const [location, setLocation] = useState<UserLocation>(DEFAULT_LOCATION);
  const [filterMyLocationOnly, setFilterMyLocationOnlyState] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isDetectingGPS, setIsDetectingGPS] = useState<boolean>(false);

  // Initial load
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setIsLoading(true);
      const [savedLoc, savedFilter] = await Promise.all([
        LocationService.getUserLocation(),
        LocationService.getFilterMyLocationOnly(),
      ]);
      if (isMounted) {
        setLocation(savedLoc);
        setFilterMyLocationOnlyState(savedFilter);
        setIsLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Set specific location manually
  const changeLocation = useCallback(async (newLocation: UserLocation) => {
    setLocation(newLocation);
    await LocationService.saveUserLocation(newLocation);
  }, []);

  // Trigger GPS detection
  const detectGPS = useCallback(async () => {
    setIsDetectingGPS(true);
    const detected = await LocationService.detectGPSLocation();
    if (detected) {
      setLocation(detected);
    }
    setIsDetectingGPS(false);
    return detected;
  }, []);

  // Toggle filter for location-specific vs all Bukidnon
  const toggleFilterMyLocationOnly = useCallback(async (enabled: boolean) => {
    setFilterMyLocationOnlyState(enabled);
    await LocationService.setFilterMyLocationOnly(enabled);
  }, []);

  return {
    location,
    filterMyLocationOnly,
    isLoading,
    isDetectingGPS,
    changeLocation,
    detectGPS,
    toggleFilterMyLocationOnly,
  };
}
