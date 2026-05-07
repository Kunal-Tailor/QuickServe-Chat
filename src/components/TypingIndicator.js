import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const Dot = ({ delay }) => {
  const scale = useRef(new Animated.Value(0.6)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(scale, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.6, duration: 350, useNativeDriver: true })
      ])
    ).start();
  }, [delay, scale]);
  return <Animated.View style={[styles.dot, { transform: [{ scale }] }]} />;
};

const TypingIndicator = () => (
  <View style={styles.wrap}>
    <Dot delay={0} />
    <Dot delay={150} />
    <Dot delay={300} />
  </View>
);

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignSelf: 'flex-start', backgroundColor: '#f1f5f9', padding: 8, borderRadius: 10, gap: 4 },
  dot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#64748b' }
});

export default TypingIndicator;
