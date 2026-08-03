import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';

export interface UserLocation {
  municipality: string;
  province: string;
  barangay: string;
  latitude?: number;
  longitude?: number;
  isGPSDetected?: boolean;
}

export const STORAGE_KEY_LOCATION = '@maanyag_user_location_v1';
export const STORAGE_KEY_FILTER_MY_LOCATION = '@maanyag_filter_my_location_v1';

// Default target location per Master Plan: Maramag, Bukidnon
export const DEFAULT_LOCATION: UserLocation = {
  municipality: 'Maramag',
  province: 'Bukidnon',
  barangay: 'Brgy. Poblacion',
  latitude: 7.7607,
  longitude: 125.0044,
  isGPSDetected: false,
};

export const BUKIDNON_MUNICIPALITIES: Record<string, string[]> = {
  Maramag: [
    'Brgy. Poblacion',
    'Anongan',
    'Bagontaas',
    'Base Camp',
    'Bayabason',
    'Camp 1',
    'Dagumbaataan',
    'Danggawan',
    'Dibulon',
    'Kiburiao',
    'Kuya',
    'La Asuncion',
    'Panadtalan',
    'San Miguel',
    'San Roque',
    'South Poblacion',
    'Tubigon',
  ],
  'Valencia City': [
    'Poblacion',
    'Bagontaas',
    'Batangan',
    'Catumbalon',
    'Colonia',
    'Concepcion',
    'Dagumbaataan',
    'Guinoyoran',
    'Laligan',
    'Lumbo',
    'Lurugan',
    'Mailag',
    'Pinamanguhan',
    'San Carlos',
  ],
  'Malaybalay City': [
    'Poblacion 1',
    'Poblacion 2',
    'Casisang',
    'Aglayan',
    'Bangcud',
    'Canocotan',
    'Kalasungay',
    'Linabo',
    'Sumpong',
  ],
  'Don Carlos': ['Poblacion', 'Bocboc', 'Kalubihon', 'New Karomatan', 'Old Kibawe', 'San Nicolas'],
  Pangantucan: ['Poblacion', 'Adtuyon', 'Bacosnon', 'Bangahan', 'Kimini'],
  Quezon: ['Poblacion', 'Butong', 'Libertad', 'Minapan', 'San Jose', 'Santa Cruz'],
  'Manolo Fortich': ['Poblacion', 'Alae', 'Damilag', 'Dahilayan', 'Lingion', 'Tankulan'],
  Kibawe: ['Poblacion', 'Bukang Liwayway', 'Labuagon', 'Marapangi', 'Old Kibawe'],
  'San Fernando': ['Poblacion', 'Halapitan', 'Kalagangan', 'Little Baguio', 'Mabuhay'],
};

export class LocationService {
  /**
   * Load saved user location or return default Maramag, Bukidnon
   */
  static async getUserLocation(): Promise<UserLocation> {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY_LOCATION);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('[LocationService] Error reading stored location:', e);
    }
    return DEFAULT_LOCATION;
  }

  /**
   * Persist chosen user location
   */
  static async saveUserLocation(location: UserLocation): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEY_LOCATION, JSON.stringify(location));
    } catch (e) {
      console.warn('[LocationService] Error saving location:', e);
    }
  }

  /**
   * Attempt to acquire GPS coordinates using expo-location and reverse geocode
   */
  static async detectGPSLocation(): Promise<UserLocation | null> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return null;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      const reverse = await Location.reverseGeocodeAsync(coords);
      if (reverse && reverse.length > 0) {
        const place = reverse[0];
        const municipality = place.city || place.subregion || place.district || 'Maramag';
        const province = place.region || 'Bukidnon';
        const barangay = place.street || place.name || 'Poblacion';

        const detected: UserLocation = {
          municipality,
          province,
          barangay,
          latitude: coords.latitude,
          longitude: coords.longitude,
          isGPSDetected: true,
        };

        await this.saveUserLocation(detected);
        return detected;
      }
    } catch (e) {
      console.warn('[LocationService] GPS detection fallback to default:', e);
    }
    return null;
  }

  /**
   * Load whether location filtering is strictly enabled
   */
  static async getFilterMyLocationOnly(): Promise<boolean> {
    try {
      const val = await AsyncStorage.getItem(STORAGE_KEY_FILTER_MY_LOCATION);
      if (val !== null) return JSON.parse(val);
    } catch (e) {
      console.warn('[LocationService] Error reading filter preference:', e);
    }
    return true; // Default to filtering by active location
  }

  /**
   * Save location filter toggle state
   */
  static async setFilterMyLocationOnly(enabled: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEY_FILTER_MY_LOCATION, JSON.stringify(enabled));
    } catch (e) {
      console.warn('[LocationService] Error saving filter preference:', e);
    }
  }
}
