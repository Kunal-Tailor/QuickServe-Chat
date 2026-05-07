import React from 'react';
import { StyleSheet, View } from 'react-native';

const OnlineIndicator = ({ online }) => <View style={[styles.dot, { backgroundColor: online ? '#22c55e' : '#94a3b8' }]} />;

const styles = StyleSheet.create({ dot: { width: 10, height: 10, borderRadius: 5 } });

export default OnlineIndicator;
