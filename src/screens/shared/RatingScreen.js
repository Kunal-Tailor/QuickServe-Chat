/* Screen look: centered stars + review input + submit */
import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import StarRating from '../../components/StarRating';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { submitReview } from '../../services/firebaseService';

const RatingScreen = ({ route, navigation }) => {
  const { user } = useAuth();
  const { jobId, revieweeId } = route.params;
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const onSubmit = async () => {
    await submitReview({ jobId, reviewerId: user.uid, revieweeId, rating, comment });
    Alert.alert('Thanks!', 'Review submitted');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StarRating value={rating} onChange={setRating} />
      <Input label="Review" value={comment} onChangeText={setComment} multiline style={{ height: 100, textAlignVertical: 'top' }} />
      <Button title="Submit Review" onPress={onSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 20, justifyContent: 'center', gap: 14 } });

export default RatingScreen;
