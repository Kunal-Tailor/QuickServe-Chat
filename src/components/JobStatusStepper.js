import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

const steps = ['pending', 'accepted', 'in_progress', 'completed'];

const JobStatusStepper = ({ status = 'pending' }) => (
  <View style={styles.row}>
    {steps.map((step) => (
      <View key={step} style={styles.stepWrap}>
        <View style={[styles.dot, steps.indexOf(step) <= steps.indexOf(status) && styles.active]} />
        <Text style={styles.text}>{step.replace('_', ' ')}</Text>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  stepWrap: { alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#d1d5db', marginBottom: 4 },
  active: { backgroundColor: colors.primary },
  text: { fontSize: 11 }
});

export default JobStatusStepper;
