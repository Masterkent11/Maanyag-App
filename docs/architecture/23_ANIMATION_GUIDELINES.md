# 23 — ANIMATION GUIDELINES & PERFORMANCE SPECIFICATION

## Purpose
This document defines motion standards, animation performance rules, and UI micro-interaction standards using React Native Reanimated (`react-native-reanimated`).

## Scope
Applies to screen transitions, modal slide-ins, tab interactions, button presses, and visual micro-animations.

## Animation Performance Principles
1. **60 FPS / 120 FPS Guarantee**: All animations MUST execute on the native UI thread using Reanimated shared values (`useSharedValue`, `useAnimatedStyle`) or native driver transforms.
2. **Subtle & Purposeful**: Micro-animations must enhance usability and provide tactile user feedback (e.g. active tab icon bounce, floating scan button press response).
3. **Centralized Motion Tokens**: Animation durations must consume tokens from `src/shared/theme/motion.ts` (`fast: 150ms`, `normal: 250ms`, `slow: 400ms`).

## Approved Motion Tokens (`src/shared/theme/motion.ts`)

```typescript
export const motion = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
  },
  easing: {
    bounce: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
    easeOut: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  },
} as const;
```

## Standard Reanimated Component Pattern

```typescript
import React from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { TouchableOpacity } from 'react-native';

export function AnimatedCard({ children, onPress }: { children: React.ReactNode; onPress: () => void }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1.0, { damping: 15 });
  };

  return (
    <TouchableOpacity onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={onPress} activeOpacity={0.9}>
      <Animated.View style={animatedStyle}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
}
```

## Allowed
- Using `Animated.View`, `useSharedValue`, and `useAnimatedStyle` for 60fps native thread transforms.
- Using `LayoutAnimation` or Reanimated layout transitions (`FadeIn`, `SlideInDown`) for modal list item additions.

## Forbidden
- ❌ **No JS Thread Layout Animations**: Never use legacy `Animated` from `react-native` with `useNativeDriver: false`.
- ❌ **No Heavy Re-renders During Animation**: Never trigger heavy state updates or network calls inside active animation frame callbacks.

## Best Practices
- Keep animations crisp, responsive, and brief (150ms–250ms).
- Always clean up active animation listeners on unmount.

## Common Mistakes
- Animating layout properties like `width` or `height` directly instead of hardware-accelerated `transform: [{ scale }]` or `opacity`.
- Causing UI thread frame drops by running un-memoized heavy array filtering during transitions.

## Enterprise Recommendations
Ensure motion adds polish without hindering usability. A user should feel the application is instantaneous and smooth at all times.
