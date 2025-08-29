import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

export const TabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.primary[500] }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = (typeof options.tabBarLabel === 'string' ? options.tabBarLabel : options.title) ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            style={[
              styles.tab,
              isFocused && { backgroundColor: theme.colors.primary[600] }
            ]}
            onPress={onPress}
          >
            <Text
              style={[
                styles.tabText,
                { color: theme.colors.secondary[50] },
                isFocused && { fontWeight: 'bold' }
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 60,
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  tabText: {
    fontSize: 14,
  },
});