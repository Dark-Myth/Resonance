import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  getDocs,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { User, JournalEntry } from '../types';

export const createOrUpdateUser = async (uid: string, data: Partial<User>) => {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, {
    ...data,
    uid,
    createdAt: new Date()
  }, { merge: true });
};

export const getUser = async (uid: string): Promise<User | null> => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    return userSnap.data() as User;
  }
  return null;
};

export const saveEntry = async (entry: Omit<JournalEntry, 'id'>): Promise<string> => {
  const entriesRef = collection(db, 'entries');
  const docRef = await addDoc(entriesRef, {
    ...entry,
    timestamp: Timestamp.fromDate(entry.timestamp)
  });
  return docRef.id;
};

export const getUserEntries = async (uid: string, limitCount = 50): Promise<JournalEntry[]> => {
  const entriesRef = collection(db, 'entries');
  const q = query(
    entriesRef,
    where('uid', '==', uid),
    orderBy('timestamp', 'desc'),
    limit(limitCount)
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    timestamp: doc.data().timestamp.toDate()
  })) as JournalEntry[];
};

export const getRecentEntries = async (uid: string, count = 3): Promise<JournalEntry[]> => {
  return getUserEntries(uid, count);
};
