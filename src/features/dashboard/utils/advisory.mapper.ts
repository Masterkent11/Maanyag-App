import { UserLocation } from '../../../shared/services/locationService';
import { PublicAdvisory } from '../domain/PublicAdvisory';

export interface AreaMatchBadge {
  name: string;
  isUserLocation: boolean;
}

export class AdvisoryMapper {
  /**
   * Determine if an area string matches current user municipality or barangay
   */
  static isAreaMatchingLocation(area: string, location: UserLocation): boolean {
    const areaLower = area.toLowerCase();
    const muniLower = location.municipality.toLowerCase();
    const brgyLower = location.barangay.toLowerCase();
    return areaLower.includes(muniLower) || areaLower.includes(brgyLower);
  }

  /**
   * Determine if advisory affects user's current active location
   */
  static isAdvisoryTargetingLocation(advisory: PublicAdvisory, location: UserLocation): boolean {
    return advisory.affected_areas.some((area) =>
      this.isAreaMatchingLocation(area, location)
    );
  }

  /**
   * Map affected areas to structured badge objects
   */
  static mapAffectedAreaBadges(
    affectedAreas: string[],
    location: UserLocation
  ): AreaMatchBadge[] {
    return affectedAreas.map((area) => ({
      name: area,
      isUserLocation: this.isAreaMatchingLocation(area, location),
    }));
  }
}
