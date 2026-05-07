/* Screen look: weekly/monthly totals and bar chart with completed payouts */
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BarChart } from 'react-native-chart-kit';
import Button from '../../components/Button';

const ProviderEarningsScreen = () => (
  <SafeAreaView style={styles.container}>
    <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.title}>Earnings</Text>
      <Text style={styles.metric}>This Week: $640</Text>
      <Text style={styles.metric}>This Month: $2,180</Text>
      <BarChart
        data={{ labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], datasets: [{ data: [50, 120, 80, 160, 230] }] }}
        width={Dimensions.get('window').width - 32}
        height={230}
        yAxisLabel="$"
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 0,
          color: (o) => `rgba(18,140,126,${o})`
        }}
        style={{ borderRadius: 12 }}
      />
      <Button title="Withdraw (UI Only)" onPress={() => {}} style={{ marginTop: 20 }} />
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f8fafc', minHeight: '100%' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  metric: { fontSize: 16, marginBottom: 8, color: '#334155' }
});

export default ProviderEarningsScreen;
