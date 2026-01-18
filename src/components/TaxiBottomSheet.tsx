import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Keyboard,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

type TaxiBottomSheetProps = {
  children: React.ReactNode;
  position?: 'bottom' | 'top';
  initialSnap?: 'expanded' | 'mid' | 'collapsed';
  collapsedHeight?: number;
  tapToExpand?: boolean;
};

const TaxiBottomSheet = ({
  children,
  position = 'bottom',
  initialSnap = 'mid',
  collapsedHeight,
  tapToExpand = false,
}: TaxiBottomSheetProps) => {
  const { height: screenHeight } = useWindowDimensions();
  const expandedHeight = useMemo(() => Math.round(screenHeight * 0.92), [screenHeight]);
  const defaultHeight = useMemo(() => Math.round(screenHeight * 0.24), [screenHeight]);
  const minHeight = collapsedHeight ?? 140;
  const maxTranslate = expandedHeight - minHeight;
  const defaultTranslate = expandedHeight - defaultHeight;
  const isTop = position === 'top';
  const minTranslate = isTop ? -maxTranslate : 0;
  const maxTranslateValue = isTop ? 0 : maxTranslate;
  const collapsedTranslate = isTop ? minTranslate : maxTranslateValue;
  const defaultTranslateValue = isTop ? -defaultTranslate : defaultTranslate;
  const initialTranslate = useMemo(() => {
    if (initialSnap === 'expanded') {
      return 0;
    }
    if (initialSnap === 'collapsed') {
      return collapsedTranslate;
    }
    return defaultTranslateValue;
  }, [collapsedTranslate, defaultTranslateValue, initialSnap]);
  const translateY = useRef(new Animated.Value(initialTranslate)).current;
  const translateYRef = useRef(0);
  const startOffsetRef = useRef(0);
  const keyboardHeightRef = useRef(0);
  const baseTranslateRef = useRef(defaultTranslateValue);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const positionBeforeKeyboardRef = useRef(defaultTranslateValue);

  useEffect(() => {
    const id = translateY.addListener(({ value }) => {
      translateYRef.current = value;
    });
    return () => translateY.removeListener(id);
  }, [translateY]);

  useEffect(() => {
    translateY.setValue(initialTranslate);
    translateYRef.current = initialTranslate;
    baseTranslateRef.current = defaultTranslateValue;
  }, [initialTranslate, translateY, defaultTranslateValue]);

  const snapTo = useCallback(
    (value: number) => {
      Animated.spring(translateY, {
        toValue: value,
        useNativeDriver: true,
        friction: 8,
        tension: 70,
      }).start();
    },
    [translateY],
  );

  const snapPoints = useMemo(() => {
    const expanded = 0;
    const mid = defaultTranslateValue;
    const collapsed = collapsedTranslate;
    return isTop ? [collapsed, mid, expanded] : [expanded, mid, collapsed];
  }, [collapsedTranslate, defaultTranslateValue, isTop]);

  const handleTap = useCallback(() => {
    if (!tapToExpand) {
      return;
    }
    if (translateYRef.current !== 0) {
      snapTo(0);
    }
  }, [snapTo, tapToExpand]);

  // Вычисляем позицию для показа раздела выбора тарифа (примерно 55% от высоты экрана)
  const tariffSectionHeight = useMemo(
    () => Math.round(screenHeight * 0.55),
    [screenHeight],
  );
  const tariffTranslate = useMemo(
    () => expandedHeight - tariffSectionHeight,
    [expandedHeight, tariffSectionHeight],
  );

  useEffect(() => {
    const keyboardWillShow = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (e) => {
        keyboardHeightRef.current = e.endCoordinates.height;
        
        // Если клавиатура открывается впервые, сохраняем текущую позицию
        if (!isKeyboardOpen) {
          positionBeforeKeyboardRef.current = translateYRef.current;
          baseTranslateRef.current = defaultTranslateValue;
        } else {
          // Если клавиатура открывается повторно, сначала возвращаемся к базовой позиции
          baseTranslateRef.current = defaultTranslateValue;
        }
        
        setIsKeyboardOpen(true);
        
        // Всегда используем базовую позицию для расчета новой позиции
        const basePosition = baseTranslateRef.current;
        const newTranslate = basePosition - e.endCoordinates.height;
        
        // Ограничиваем, чтобы модалка не ушла выше нуля
        const clampedTranslate = Math.max(minTranslate, Math.min(0, newTranslate));
        
        // Если клавиатура открывается повторно, сначала возвращаемся к базовой позиции
        if (isKeyboardOpen && Math.abs(translateYRef.current - basePosition) > 10) {
          // Сначала быстро возвращаемся к базовой позиции
          Animated.timing(translateY, {
            toValue: basePosition,
            duration: 150,
            useNativeDriver: true,
          }).start(() => {
            // Затем поднимаем на высоту клавиатуры
            snapTo(clampedTranslate);
          });
        } else {
          snapTo(clampedTranslate);
        }
      },
    );

    const keyboardWillHide = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        keyboardHeightRef.current = 0;
        setIsKeyboardOpen(false);
        
        // Сбрасываем базовую позицию
        baseTranslateRef.current = defaultTranslateValue;
        positionBeforeKeyboardRef.current = defaultTranslateValue;
        
        // Разворачиваем модалку до раздела выбора тарифа с приятной анимацией
        Animated.spring(translateY, {
          toValue: tariffTranslate,
          useNativeDriver: true,
          friction: 8,
          tension: 70,
        }).start();
        translateYRef.current = tariffTranslate;
      },
    );

    return () => {
      keyboardWillShow.remove();
      keyboardWillHide.remove();
    };
  }, [snapTo, tariffTranslate, translateY, defaultTranslateValue, minTranslate, isKeyboardOpen]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dy) > Math.abs(gesture.dx) &&
          Math.abs(gesture.dy) > 6 &&
          !(translateYRef.current === 0 && gesture.dy < 0),
        onPanResponderGrant: () => {
          startOffsetRef.current = translateYRef.current;
        },
        onPanResponderMove: (_, gesture) => {
          const next = Math.min(
            Math.max(minTranslate, startOffsetRef.current + gesture.dy),
            maxTranslateValue,
          );
          translateY.setValue(next);
        },
        onPanResponderRelease: (_, gesture) => {
          const next = Math.min(
            Math.max(minTranslate, startOffsetRef.current + gesture.dy),
            maxTranslateValue,
          );
          const velocity = gesture.vy;
          const shouldExpand = isTop ? velocity > 0.8 : velocity < -0.8;
          const shouldCollapse = isTop ? velocity < -0.8 : velocity > 0.8;

          if (shouldExpand) {
            snapTo(0);
            return;
          }

          if (shouldCollapse) {
            snapTo(collapsedTranslate);
            return;
          }

          let closest = snapPoints[0];
          let minDistance = Math.abs(next - snapPoints[0]);
          for (let i = 1; i < snapPoints.length; i += 1) {
            const distance = Math.abs(next - snapPoints[i]);
            if (distance < minDistance) {
              minDistance = distance;
              closest = snapPoints[i];
            }
          }
          snapTo(closest);
        },
      }),
    [collapsedTranslate, maxTranslateValue, minTranslate, snapPoints, snapTo],
  );

  return (
    <Animated.View
      style={[
        styles.sheet,
        {
          height: expandedHeight,
          top: isTop ? 0 : undefined,
          bottom: isTop ? undefined : 0,
          transform: [{ translateY }],
        },
      ]}
      {...panResponder.panHandlers}>
      <Pressable style={styles.handleContainer} onPress={handleTap}>
        <View style={styles.handle} />
      </Pressable>
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderTopWidth: 1,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderColor: '#E5E5E5',
  },
  handleContainer: {
    paddingTop: 8,
    paddingBottom: 12,
    alignItems: 'center',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E5E5E5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 22,
    paddingBottom: 20,
  },
});

export default TaxiBottomSheet;
