/* Screen look: 3 swipe slides with app intro and "Get Started" button */
import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button';

const WIDTH = Dimensions.get('window').width;
const slides = [
  { id: '1', title: 'Post Jobs Fast', text: 'Tell us what service you need and get instant responses.' },
  { id: '2', title: 'Live Quotes', text: 'Nearby providers send quotes in real-time.' },
  { id: '3', title: 'Chat & Complete', text: 'Chat, track progress, and complete securely.' }
];

const OnboardingScreen = ({ navigation }) => {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);
  const totalSlides = slides.length;

  const goNext = () => {
    const nextIndex = Math.min(index + 1, totalSlides - 1);
    const nextOffset = nextIndex * WIDTH;
    ref.current?.scrollToOffset({ offset: nextOffset, animated: true });
    setIndex(nextIndex);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ref={ref}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, i) => ({ length: WIDTH, offset: WIDTH * i, index: i })}
        onScrollToIndexFailed={({ index: failedIndex }) =>
          ref.current?.scrollToOffset({ offset: failedIndex * WIDTH, animated: true })
        }
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / WIDTH))}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text>{index + 1}/{totalSlides}</Text>
        {index === totalSlides - 1 ? (
          <Button title="Get Started" onPress={() => navigation.replace('Login')} style={{ width: 160 }} />
        ) : (
          <Button title="Next" onPress={goNext} style={{ width: 120 }} />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  slide: { width: WIDTH, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 12 },
  text: { textAlign: 'center', color: '#475569', fontSize: 16 },
  footer: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }
});

export default OnboardingScreen;
