import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';
import { formatTimeAgo } from '../utils/helpers';

const ChatBubble = ({ item, mine }) => (
  <View style={[styles.container, mine ? styles.mine : styles.theirs]}>
    <Text>{item.text}</Text>
    <View style={styles.meta}>
      <Text style={styles.time}>{formatTimeAgo(item.timestamp)}</Text>
      {mine && <Text style={styles.time}>{item.isRead ? '✓✓' : '✓'}</Text>}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    maxWidth: '80%',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10
  },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.blueBubble },
  theirs: { alignSelf: 'flex-start', backgroundColor: colors.grayBubble },
  meta: { flexDirection: 'row', justifyContent: 'flex-end', gap: 6 },
  time: { color: colors.muted, fontSize: 11, marginTop: 4 }
});

export default ChatBubble;
