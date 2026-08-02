import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Switch, ScrollView, TextInput, Alert } from 'react-native';
import { X, Moon, Sun, DollarSign, Globe, Bell, User, RefreshCw, Check, LogOut } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useAuth } from '../../auth/hooks/useAuth';
import { SyncWorker } from '../../../core/sync/SyncWorker';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

const CURRENCIES = [
  { code: 'PHP', symbol: '₱', label: 'Philippine Peso (PHP)' },
  { code: 'USD', symbol: '$', label: 'US Dollar (USD)' },
  { code: 'EUR', symbol: '€', label: 'Euro (EUR)' },
  { code: 'GBP', symbol: '£', label: 'British Pound (GBP)' },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen (JPY)' },
];

export const SettingsModal: React.FC<{ visible: boolean; onClose: () => void }> = ({ visible, onClose }) => {
  const { isDark, toggleTheme, themeColors } = useAppTheme();
  const { user, updateProfile, signOut, openAuthModal } = useAuth();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [selectedCurrency, setSelectedCurrency] = useState(user?.currency || 'PHP');
  const [billAlertsEnabled, setBillAlertsEnabled] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  if (!visible) return null;

  const handleSaveProfile = async () => {
    if (!user) return;
    try {
      await updateProfile({
        displayName: displayName.trim(),
        currency: selectedCurrency,
      });
      Alert.alert('Settings Updated', 'Your profile preferences have been saved.');
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed updating settings.');
    }
  };

  const handleForceSync = async () => {
    setIsSyncing(true);
    try {
      await SyncWorker.processQueue();
      Alert.alert('Sync Complete', 'All offline pending data synced with Supabase backend.');
    } catch (err: any) {
      Alert.alert('Sync Warning', 'Could not sync all items with backend.');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: themeColors.text }]}>Settings & Preferences</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={themeColors.subtext} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {/* Account Info */}
            <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>Account & Profile</Text>
            <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
              <User size={18} color={colors.brand.mauve} />
              <TextInput
                placeholder="Display Name"
                placeholderTextColor={themeColors.subtext}
                style={[styles.input, { color: themeColors.text }]}
                value={displayName}
                onChangeText={setDisplayName}
              />
            </View>

            {/* Appearance */}
            <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>Appearance</Text>
            <View style={styles.rowItem}>
              <View style={styles.rowLeft}>
                {isDark ? <Moon size={18} color={colors.brand.coral} /> : <Sun size={18} color={colors.brand.coral} />}
                <Text style={[styles.rowLabel, { color: themeColors.text }]}>Dark Mode</Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#767577', true: colors.brand.plum }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Currency Preference */}
            <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>Currency Standard</Text>
            <View style={styles.currencyWrap}>
              {CURRENCIES.map((curr) => {
                const isSelected = selectedCurrency === curr.code;
                return (
                  <TouchableOpacity
                    key={curr.code}
                    onPress={() => setSelectedCurrency(curr.code)}
                    style={[
                      styles.currencyChip,
                      {
                        backgroundColor: isSelected ? colors.brand.plum : isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6',
                        borderColor: isSelected ? colors.brand.plum : themeColors.border,
                      },
                    ]}
                  >
                    <Text style={[styles.currencyChipText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>
                      {curr.symbol} {curr.code}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Notifications */}
            <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>Push Notifications</Text>
            <View style={styles.rowItem}>
              <View style={styles.rowLeft}>
                <Bell size={18} color={colors.brand.mauve} />
                <Text style={[styles.rowLabel, { color: themeColors.text }]}>Bill & Budget Alerts</Text>
              </View>
              <Switch
                value={billAlertsEnabled}
                onValueChange={setBillAlertsEnabled}
                trackColor={{ false: '#767577', true: colors.brand.coral }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Data Sync */}
            <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>Cloud Synchronization</Text>
            <TouchableOpacity
              onPress={handleForceSync}
              disabled={isSyncing}
              style={[styles.syncBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F0EDF1', borderColor: themeColors.border }]}
            >
              <RefreshCw size={18} color={colors.brand.plum} />
              <Text style={[styles.syncBtnText, { color: themeColors.text }]}>
                {isSyncing ? 'Syncing with Supabase...' : 'Force Sync SQLite Queue'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleSaveProfile} style={[styles.saveBtn, { backgroundColor: colors.brand.plum }]}>
              <Check size={20} color="#FFFFFF" />
              <Text style={styles.saveBtnText}>Save Preferences</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  card: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    maxHeight: '90%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: '800',
  },
  closeBtn: {
    padding: spacing.xxs,
  },
  content: {
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  sectionHead: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: spacing.xs,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 52,
    gap: spacing.xs,
  },
  input: {
    flex: 1,
    fontSize: typography.sizes.md,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rowLabel: {
    fontSize: typography.sizes.md,
    fontWeight: '600',
  },
  currencyWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  currencyChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  currencyChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  syncBtn: {
    height: 50,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginVertical: spacing.xs,
  },
  syncBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: '700',
  },
  saveBtn: {
    height: 52,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.md,
    fontWeight: '700',
  },
});
