import { StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { elevation } from '../../../shared/theme/elevation';

const CORNER = {
  position: 'absolute' as const,
  width: 28,
  height: 28,
  borderColor: colors.brand.coral,
};

export const scannerStyles = StyleSheet.create({
  container: { flex: 1 },

  cameraViewport: {
    flex: 1,
    backgroundColor: '#0A0610',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 280,
  },
  scanFrame: {
    width: 260,
    height: 340,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  cornerTL: { ...CORNER, top: '18%', left: '12%', borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 8 },
  cornerTR: { ...CORNER, top: '18%', right: '12%', borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 8 },
  cornerBL: { ...CORNER, bottom: '18%', left: '12%', borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 8 },
  cornerBR: { ...CORNER, bottom: '18%', right: '12%', borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 8 },
  scanIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(239, 135, 103, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  frameText: {
    color: '#FFFFFF',
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.85,
    lineHeight: 20,
    fontWeight: '500',
  },
  cameraHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.md,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  cameraHintText: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 11,
    fontWeight: '500',
  },

  controls: {
    padding: spacing.lg,
    paddingBottom: 110,
  },
  controlTitle: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  controlSub: {
    fontSize: 13,
    marginTop: 4,
    marginBottom: spacing.md,
    lineHeight: 19,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  presetBtn: {
    width: '48%',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    ...elevation.sm,
  },
  presetIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  presetLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  presetSub: {
    fontSize: 12,
    marginTop: 2,
  },

  modalContainer: { flex: 1 },
  modalScroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: 12,
  },
  modalTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 8,
  },
  modalClose: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dupBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: spacing.md,
    borderRadius: 16,
    backgroundColor: '#FEF0EB',
    borderWidth: 1,
    borderColor: 'rgba(239, 135, 103, 0.3)',
    marginBottom: spacing.md,
  },
  dupBannerText: {
    flex: 1,
    color: colors.brand.coral,
    fontWeight: '600',
    fontSize: 13,
    lineHeight: 18,
  },
  formCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: spacing.lg,
    ...elevation.sm,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.brand.mauve,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: spacing.sm,
    marginBottom: 6,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    fontSize: 15,
  },
  errorText: {
    color: colors.utility.danger,
    fontSize: 11,
    marginTop: 4,
  },
  ocrBox: {
    padding: spacing.sm,
    borderRadius: 12,
    marginTop: 4,
  },
  btnRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
});
