import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Switch, ScrollView, Alert, SafeAreaView } from 'react-native';
import { ArrowLeft, Moon, Sun, Bell, User, RefreshCw, Info } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useAuth } from '../../auth/hooks/useAuth';
import { useSettingsStore, CurrencyCode, LanguageCode } from '../../../shared/stores/settings.store';
import { SyncWorker } from '../../../core/sync/SyncWorker';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

const CURRENCIES: { code: CurrencyCode; label: string }[] = [
  { code: 'PHP', label: '₱ PHP' },
  { code: 'USD', label: '$ USD' },
  { code: 'EUR', label: '€ EUR' },
  { code: 'GBP', label: '£ GBP' },
  { code: 'JPY', label: '¥ JPY' },
];

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fil', label: 'Filipino' },
  { code: 'ceb', label: 'Cebuano' },
];

export const SettingsModal: React.FC<{ visible: boolean; onClose: () => void }> = ({ visible, onClose }) => {
  const { isDark, toggleTheme, themeColors } = useAppTheme();
  const { user } = useAuth();
  const { currency, setCurrency, language, setLanguage, billAlertsEnabled, toggleBillAlerts } = useSettingsStore();

  const [isSyncing, setIsSyncing] = useState(false);

  if (!visible) return null;

  const handleCloudSync = async () => {
    setIsSyncing(true);
    try {
      await SyncWorker.processQueue();
      Alert.alert('Cloud Sync Complete', 'All offline pending data synced with backend.');
    } catch (err: any) {
      Alert.alert('Sync Notice', 'Data queued for automatic background sync.');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <SafeAreaView style={[styles.fullScreen, { backgroundColor: isDark ? themeColors.bg : '#FFFFFF' }]}>
        {/* Top Navigation Header */}
        <View style={[styles.navBar, { borderBottomColor: themeColors.border }]}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn} activeOpacity={0.7}>
            <ArrowLeft size={20} color={themeColors.text} />
          </TouchableOpacity>
          <Text style={[styles.navTitle, { color: themeColors.text }]}>Settings & Preferences</Text>
          <View style={{ width: 36 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
          {/* Centered Avatar & Profile Name */}
          <View style={styles.centeredProfile}>
            <View style={[styles.avatar, { backgroundColor: themeColors.primary }]}>
              <User size={30} color="#FFFFFF" />
            </View>
            <Text style={[styles.profileName, { color: themeColors.text }]}>{user?.displayName || 'Kent'}</Text>
            <Text style={[styles.profileSub, { color: themeColors.subtext }]}>{user?.email || 'Local User'}</Text>
          </View>

          {/* Minimalist Native Settings List Items */}
          <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>APPEARANCE</Text>
          <View style={[styles.rowItem, { borderBottomColor: themeColors.border }]}>
            <View style={styles.rowLeft}>
              {isDark ? <Moon size={16} color={themeColors.accent} /> : <Sun size={16} color={themeColors.accent} />}
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>Dark Mode</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#767577', true: themeColors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>CURRENCY STANDARD</Text>
          <View style={styles.chipsRow}>
            {CURRENCIES.map((curr) => {
              const isSelected = currency === curr.code;
              return (
                <TouchableOpacity
                  key={curr.code}
                  onPress={() => setCurrency(curr.code)}
                  style={[
                    styles.chip,
                    isSelected
                      ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                      : { backgroundColor: isDark ? themeColors.card : '#F0EDF4', borderColor: themeColors.border },
                  ]}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.chipText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>
                    {curr.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>LANGUAGE & LOCALIZATION</Text>
          <View style={styles.chipsRow}>
            {LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <TouchableOpacity
                  key={lang.code}
                  onPress={() => setLanguage(lang.code)}
                  style={[
                    styles.chip,
                    isSelected
                      ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                      : { backgroundColor: isDark ? themeColors.card : '#F0EDF4', borderColor: themeColors.border },
                  ]}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.chipText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>
                    {lang.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>PUSH NOTIFICATIONS</Text>
          <View style={[styles.rowItem, { borderBottomColor: themeColors.border }]}>
            <View style={styles.rowLeft}>
              <Bell size={16} color={themeColors.primary} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>Bill & Utility Alerts</Text>
            </View>
            <Switch
              value={billAlertsEnabled}
              onValueChange={toggleBillAlerts}
              trackColor={{ false: '#767577', true: themeColors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={[styles.sectionHead, { color: themeColors.subtext }]}>CLOUD SYNCHRONIZATION</Text>
          <TouchableOpacity
            onPress={handleCloudSync}
            disabled={isSyncing}
            style={[styles.syncRowItem, { borderBottomColor: themeColors.border }]}
            activeOpacity={0.7}
          >
            <View style={styles.rowLeft}>
              <RefreshCw size={16} color={themeColors.primary} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>
                {isSyncing ? 'Syncing with Cloud...' : 'Sync Cloud Data Now'}
              </Text>
            </View>
            <TouchableOpacity onPress={() => Alert.alert('Cloud Sync', 'Syncs offline receipts & bill reminders with Supabase cloud.')}>
              <Info size={16} color={themeColors.subtext} />
            </TouchableOpacity>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fullScreen: { flex: 1 },
  navBar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  navTitle: { fontSize: 16, fontWeight: '800' },
  scrollBody: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: spacing.xxs },
  centeredProfile: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: 4,
  },
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  profileName: { fontSize: 18, fontWeight: '800' },
  profileSub: { fontSize: 12 },
  sectionHead: { fontSize: 10, fontWeight: '800', letterSpacing: 0.6, marginTop: 14, marginBottom: 4 },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  syncRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowLabel: { fontSize: 13, fontWeight: '700' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: radius.full, borderWidth: 1 },
  chipText: { fontSize: 11, fontWeight: '700' },
});
