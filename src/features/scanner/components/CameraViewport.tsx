import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Linking, Platform } from 'react-native';
import { CameraView, FlashMode } from 'expo-camera';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Zap, ZapOff, Image as ImageIcon, Camera as CameraIcon, RotateCcw, Lock, ScanLine } from 'lucide-react-native';
import { useScannerStore } from '../store/scanner.store';
import { useCameraPermission } from '../hooks/useCameraPermission';
import { useGalleryImport } from '../hooks/useGalleryImport';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { scannerStyles } from '../styles/scanner.styles';
import { logger } from '../../../core/logger';

export const CameraViewport: React.FC = () => {
  const cameraRef = useRef<any>(null);
  const { hasPermission, requestPermission } = useCameraPermission();
  const { importFromGallery } = useGalleryImport();

  const capturedUri = useScannerStore((state) => state.capturedUri);
  const setCapturedUri = useScannerStore((state) => state.setCapturedUri);

  const [flashMode, setFlashMode] = useState<FlashMode>('off');
  const [zoom, setZoom] = useState<number>(0);
  const [facing, setFacing] = useState<'back' | 'front'>('back');

  // Animated scan line
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(
      withTiming(320, {
        duration: 2200,
        easing: Easing.inOut(Easing.quad),
      }),
      -1,
      true
    );
  }, [translateY]);

  const animatedLineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const toggleFlash = () => {
    setFlashMode((prev) => {
      if (prev === 'off') return 'on';
      if (prev === 'on') return 'auto';
      return 'off';
    });
  };

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.9,
        base64: false,
      });
      if (photo?.uri) {
        logger.info('Camera photo captured', { uri: photo.uri });
        setCapturedUri(photo.uri);
      }
    } catch (err) {
      logger.error('Failed to take camera picture', err);
    }
  };

  const handleGallery = async () => {
    const uri = await importFromGallery();
    if (uri) {
      setCapturedUri(uri);
    }
  };

  const handleRetake = () => {
    setCapturedUri(null);
  };

  // Permission Denial View
  if (hasPermission === false) {
    return (
      <View style={scannerStyles.denialContainer}>
        <Lock size={48} color={colors.brand.coral} strokeWidth={1.8} />
        <Text style={scannerStyles.denialTitle}>Camera Access Required</Text>
        <Text style={scannerStyles.denialSub}>
          Maanyag needs camera permission to capture and scan your utility bills and receipts.
        </Text>
        <TouchableOpacity
          style={scannerStyles.denialBtn}
          onPress={async () => {
            const granted = await requestPermission();
            if (!granted && Platform.OS !== 'web') {
              Linking.openSettings();
            }
          }}
          activeOpacity={0.8}
        >
          <Text style={scannerStyles.denialBtnText}>Open Settings</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Captured Photo Preview State
  if (capturedUri) {
    return (
      <View style={scannerStyles.cameraViewport}>
        <Image source={{ uri: capturedUri }} style={scannerStyles.previewImage} />
        <View style={scannerStyles.retakeBar}>
          <TouchableOpacity style={scannerStyles.retakeBtn} onPress={handleRetake} activeOpacity={0.8}>
            <RotateCcw size={18} color="#FFFFFF" />
            <Text style={scannerStyles.retakeBtnText}>Retake Photo</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Web / Simulator Fallback when CameraView is unavailable
  if (Platform.OS === 'web') {
    return (
      <View style={scannerStyles.cameraViewport}>
        <View style={scannerStyles.scanFrame}>
          <View style={scannerStyles.scanIconWrap}>
            <ScanLine size={40} color={colors.brand.coral} strokeWidth={1.8} />
          </View>
          <Text style={scannerStyles.frameText}>Simulator / Web Fallback</Text>
          <TouchableOpacity style={[scannerStyles.denialBtn, { marginTop: 16 }]} onPress={handleGallery}>
            <Text style={scannerStyles.denialBtnText}>Select Receipt Image</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={scannerStyles.cameraViewport}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1, width: '100%' }}
        facing={facing}
        flash={flashMode}
        zoom={zoom}
      >
        {/* Top Controls Bar */}
        <View style={scannerStyles.topBar}>
          <TouchableOpacity
            style={[scannerStyles.topBtn, flashMode !== 'off' && scannerStyles.topBtnActive]}
            onPress={toggleFlash}
            activeOpacity={0.7}
          >
            {flashMode === 'off' ? (
              <ZapOff size={20} color="#FFFFFF" />
            ) : (
              <Zap size={20} color={colors.brand.coral} />
            )}
          </TouchableOpacity>
        </View>

        {/* Scan Frame Overlay */}
        <View style={scannerStyles.cornerTL} />
        <View style={scannerStyles.cornerTR} />
        <View style={scannerStyles.cornerBL} />
        <View style={scannerStyles.cornerBR} />

        <View style={[scannerStyles.scanFrame, { alignSelf: 'center', marginTop: 'auto', marginBottom: 'auto' }]}>
          <Animated.View style={[scannerStyles.animatedScanLine, animatedLineStyle]} />
          <Text style={[scannerStyles.frameText, { marginTop: 'auto', marginBottom: 20 }]}>
            {labels.scanner.framePrompt}
          </Text>
        </View>

        {/* Bottom Controls Bar */}
        <View style={scannerStyles.bottomBar}>
          <TouchableOpacity style={scannerStyles.sideBtn} onPress={handleGallery} activeOpacity={0.7}>
            <ImageIcon size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity style={scannerStyles.captureBtnOuter} onPress={handleCapture} activeOpacity={0.85}>
            <View style={scannerStyles.captureBtnInner} />
          </TouchableOpacity>

          <TouchableOpacity
            style={scannerStyles.sideBtn}
            onPress={() => setFacing((prev) => (prev === 'back' ? 'front' : 'back'))}
            activeOpacity={0.7}
          >
            <CameraIcon size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
};
