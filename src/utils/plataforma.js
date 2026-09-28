import { Platform } from 'react-native';

export const webPointer = Platform.OS === 'web' ? { cursor: 'pointer' } : {};