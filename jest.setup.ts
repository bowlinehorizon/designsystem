import '@testing-library/react-native/extend-expect';

jest.mock('./src/hooks', () => ({ useReducedMotion: () => true }));
