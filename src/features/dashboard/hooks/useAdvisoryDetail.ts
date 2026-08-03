import { useState, useCallback, useMemo } from 'react';
import { PublicAdvisory } from '../domain/PublicAdvisory';
import { UserLocation } from '../../../shared/services/locationService';
import { AdvisoryCategoryConfig, CategoryVisualConfig } from '../domain/advisoryCategoryConfig';
import { AdvisoryInteractionService } from '../services/AdvisoryInteractionService';
import { AdvisoryMapper, AreaMatchBadge } from '../utils/advisory.mapper';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';

export interface UseAdvisoryDetailReturn {
  isReminderSet: boolean;
  categoryConfig: CategoryVisualConfig;
  areaBadges: AreaMatchBadge[];
  toggleReminder: () => void;
  share: () => void;
  call: () => void;
}

export function useAdvisoryDetail(
  advisory: PublicAdvisory | null,
  userLocation: UserLocation
): UseAdvisoryDetailReturn {
  const { themeColors } = useAppTheme();
  const [isReminderSet, setIsReminderSet] = useState<boolean>(false);

  const categoryConfig = useMemo(() => {
    if (!advisory) {
      return AdvisoryCategoryConfig.getConfig('General', themeColors);
    }
    return AdvisoryCategoryConfig.getConfig(advisory.category, themeColors);
  }, [advisory, themeColors]);

  const areaBadges = useMemo(() => {
    if (!advisory) return [];
    return AdvisoryMapper.mapAffectedAreaBadges(advisory.affected_areas, userLocation);
  }, [advisory, userLocation]);

  const toggleReminder = useCallback(() => {
    if (!advisory) return;
    const next = !isReminderSet;
    setIsReminderSet(next);
    AdvisoryInteractionService.showReminderAlert(advisory.title, next);
  }, [advisory, isReminderSet]);

  const share = useCallback(() => {
    if (!advisory) return;
    AdvisoryInteractionService.shareAdvisory(advisory);
  }, [advisory]);

  const call = useCallback(() => {
    if (!advisory || !advisory.contact_number) return;
    AdvisoryInteractionService.callProvider(advisory.contact_number);
  }, [advisory]);

  return {
    isReminderSet,
    categoryConfig,
    areaBadges,
    toggleReminder,
    share,
    call,
  };
}
