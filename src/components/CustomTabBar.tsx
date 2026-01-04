import { useMemo, useCallback } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const ACCESSIBILITY_ROLE = 'button';
const ACTIVE_OPACITY = 0.7;
const TEXT_NUMBER_OF_LINES = 1;
const TEXT_ELLIPSIZE_MODE = 'tail' as const;
const TAB_PRESS_EVENT_TYPE = 'tabPress';
const LABEL_POSITION = 'below-icon' as const;
const COLOR_FOCUSED = '#fff';
const COLOR_UNFOCUSED = '#888';

type TabItemProps = {
  route: BottomTabBarProps['state']['routes'][0];
  index: number;
  options: BottomTabBarProps['descriptors'][string]['options'];
  isFocused: boolean;
  onPress: () => void;
};

const TabItem = ({ route, options, isFocused, onPress }: TabItemProps) => {
  const label = options.tabBarLabel ?? options.title ?? route.name;

  const labelContent = useMemo(() => {
    if (typeof label === 'function') {
      return label({
        focused: isFocused,
        color: isFocused ? COLOR_FOCUSED : COLOR_UNFOCUSED,
        position: LABEL_POSITION,
        children: route.name,
      });
    }
    return label;
  }, [label, isFocused, route.name]);

  return (
    <TouchableOpacity
      accessibilityRole={ACCESSIBILITY_ROLE}
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      onPress={onPress}
      style={[styles.tab, isFocused && styles.tabFocused]}
      activeOpacity={ACTIVE_OPACITY}>
      <Text
        style={[styles.label, isFocused && styles.labelFocused]}
        numberOfLines={TEXT_NUMBER_OF_LINES}
        ellipsizeMode={TEXT_ELLIPSIZE_MODE}>
        {labelContent}
      </Text>
    </TouchableOpacity>
  );
};

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const tabs = useMemo(() => {
    return state.routes.map((route, index) => {
      const { options } = descriptors[route.key];
      const isFocused = state.index === index;

      const onPress = () => {
        const event = navigation.emit({
          type: TAB_PRESS_EVENT_TYPE,
          target: route.key,
          canPreventDefault: true,
        });
        if (!isFocused && !event.defaultPrevented) {
          navigation.navigate(route.name);
        }
      };

      return (
        <TabItem
          key={route.key}
          route={route}
          index={index}
          options={options}
          isFocused={isFocused}
          onPress={onPress}
        />
      );
    });
  }, [state.routes, state.index, descriptors, navigation]);

  return <View style={styles.container}>{tabs}</View>;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#000',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabFocused: {
    borderBottomWidth: 2,
    borderBottomColor: '#fff',
  },
  label: {
    color: '#888',
    fontSize: 14,
  },
  labelFocused: {
    color: '#fff',
  },
});

export default CustomTabBar;

