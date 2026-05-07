import { formatDistanceToNow } from 'date-fns';

export const formatTimeAgo = (dateValue) => {
  if (!dateValue) return '';
  const date = dateValue?.toDate ? dateValue.toDate() : new Date(dateValue);
  return formatDistanceToNow(date, { addSuffix: true });
};

export const toKm = (meters) => `${(meters / 1000).toFixed(1)} km`;

export const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
