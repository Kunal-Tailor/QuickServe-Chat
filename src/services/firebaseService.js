import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from './firebase';

export const postJob = async (payload, imageAsset) => {
  let imageURL = '';
  if (imageAsset?.uri) {
    const blob = await (await fetch(imageAsset.uri)).blob();
    const storageRef = ref(storage, `jobs/${Date.now()}-${imageAsset.fileName || 'job.jpg'}`);
    await uploadBytes(storageRef, blob);
    imageURL = await getDownloadURL(storageRef);
  }
  const job = {
    ...payload,
    imageURL,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };
  const docRef = await addDoc(collection(db, 'jobs'), job);
  return docRef.id;
};

export const getJobFeed = (providerCategories, callback) => {
  const q = query(
    collection(db, 'jobs'),
    where('category', 'in', providerCategories.length ? providerCategories : ['Plumber']),
    where('status', 'in', ['pending', 'accepted']),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
};

export const sendQuote = async ({ jobId, providerId, price, message, estimatedTime }) => {
  return addDoc(collection(db, 'quotes'), {
    jobId,
    providerId,
    price: Number(price),
    message,
    estimatedTime,
    status: 'pending',
    createdAt: serverTimestamp()
  });
};

export const createChatThread = async ({ jobId, customerId, providerId }) => {
  const chatId = `${jobId}_${customerId}_${providerId}`;
  await setDoc(doc(db, 'chats', chatId), {
    jobId,
    customerId,
    providerId,
    status: 'pending',
    lastMessage: '',
    lastMessageTime: serverTimestamp(),
    unreadCountCustomer: 0,
    unreadCountProvider: 0
  });
  return chatId;
};

export const acceptQuote = async ({ quoteId, jobId, customerId, providerId }) => {
  await updateDoc(doc(db, 'quotes', quoteId), { status: 'accepted' });
  const chatId = await createChatThread({ jobId, customerId, providerId });
  await updateDoc(doc(db, 'jobs', jobId), { status: 'accepted', providerId, chatId, updatedAt: serverTimestamp() });
  return chatId;
};

export const sendMessage = async ({ chatId, senderId, receiverRole, text = '', type = 'text', imageURL = '', location = null }) => {
  await addDoc(collection(db, 'messages', chatId, 'messages'), {
    senderId,
    text,
    type,
    timestamp: serverTimestamp(),
    isRead: false,
    imageURL,
    location
  });
  await updateDoc(doc(db, 'chats', chatId), {
    lastMessage: type === 'text' ? text : type,
    lastMessageTime: serverTimestamp(),
    [`unreadCount${receiverRole === 'customer' ? 'Customer' : 'Provider'}`]: increment(1)
  });
};

export const getMessages = (chatId, callback) => {
  const q = query(collection(db, 'messages', chatId, 'messages'), orderBy('timestamp', 'asc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
};

export const updateJobStatus = async (jobId, status) => {
  await updateDoc(doc(db, 'jobs', jobId), { status, updatedAt: serverTimestamp() });
};

export const shareLocation = async (chatId, senderId, receiverRole, coords) => {
  return sendMessage({
    chatId,
    senderId,
    receiverRole,
    type: 'location',
    location: coords,
    text: 'Shared location'
  });
};

export const submitReview = async ({ jobId, reviewerId, revieweeId, rating, comment }) => {
  await addDoc(collection(db, 'reviews'), {
    jobId,
    reviewerId,
    revieweeId,
    rating,
    comment,
    createdAt: serverTimestamp()
  });
  const q = query(collection(db, 'reviews'), where('revieweeId', '==', revieweeId));
  const snap = await getDocs(q);
  const reviews = snap.docs.map((d) => d.data().rating);
  const avg = reviews.reduce((a, b) => a + b, 0) / (reviews.length || 1);
  await updateDoc(doc(db, 'users', revieweeId), {
    rating: Number(avg.toFixed(1)),
    totalReviews: reviews.length
  });
};

export const getUserById = async (userId) => {
  const userDoc = await getDoc(doc(db, 'users', userId));
  return { id: userDoc.id, ...userDoc.data() };
};

export const updateOnlineStatus = async (userId, isOnline, location = null) => {
  await updateDoc(doc(db, 'users', userId), { isOnline, location, updatedAt: serverTimestamp() });
};
