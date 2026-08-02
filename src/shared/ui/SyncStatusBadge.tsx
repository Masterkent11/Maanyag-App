import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Clock, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react-native';
import { colors } from '../theme/colors';

export type SyncStatus = 'PENDING' | 'QUEUED' | 'SYNCING' | 'SYNCED' | 'FAILED';

export interface SyncStatusBadgeProps {
  status: SyncStatus;
  onRetry?: () => void;
  showText?: boolean;
}

export const SyncStatusBadge: React.FC<SyncStatusBadgeProps> = ({
  status,
  onRetry,
  showText = true,
}) => {
  switch (status) {
    case 'PENDING':
      return (
        <View style={[styles.badge, styles.pendingBadge]}>
          <Clock size={12} color={colors.text.secondary} strokeWidth={2} />
          {showText && <Text style={[styles.label, { color: colors.text.secondary }]}>Pending</Text>}
        </View>
      );
    case 'QUEUED':
      return (
        <View style={[styles.badge, styles.queuedBadge]}>
          <RefreshCw size={12} color={colors.status.info} strokeWidth={2} />
          {showText && <Text style={[styles.label, { color: colors.status.info }]}>In queue</Text>}
        </View>
      );
    case 'SYNCING':
      return (
        <View style={[styles.badge, styles.syncingBadge]}>
          <ActivityIndicator size="small" color={colors.status.info} style={{ transform: [{ scale: 0.6 }] }} />
          {showText && <Text style={[styles.label, { color: colors.status.info }]}>Syncing...</Text>}
        </View>
      );
    case 'SYNCED':
      return (
        <View style={[styles.badge, styles.syncedBadge]}>
          <CheckCircle size={12} color={colors.status.success} strokeWidth={2} />
          {showText && <Text style={[styles.label, { color: colors.status.success }]}>Synced</Text>}
        </View>
      );
    case 'FAILED':
      return (
        <TouchableOpacity
          onPress={onRetry}
          disabled={!onRetry}
          activeOpacity={0.7}
          style={[styles.badge, styles.failedBadge]}
        >
          <AlertCircle size={12} color={colors.status.danger} strokeWidth={2.5} />
          {showText && <Text style={[styles.label, { color: colors.status.danger, fontWeight: '600' }]}>Sync failed (Retry)</Text>}
        </TouchableOpacity>
      );
    default:
      return null;
  }
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
  },
  pendingBadge: {
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
  },
  queuedBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
  },
  syncingBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  syncedBadge: {
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
  },
  failedBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
});
