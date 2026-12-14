import Constants from 'expo-constants';

// Gateway origin for the app. Simulator: 127.0.0.1, Android emulator: 10.0.2.2,
// a real phone: this computer's LAN address. Set it in app.json `extra.apiBaseUrl`.
const fallback = 'http://127.0.0.1:8080';
const configured = Constants.expoConfig?.extra?.apiBaseUrl;

export const apiBaseUrl = typeof configured === 'string' && configured ? configured : fallback;

// Live streams (SSE) have their own gateway (8180): `extra.streamBaseUrl`, same host rules as above.
const streamFallback = 'http://127.0.0.1:8180';
const configuredStream = Constants.expoConfig?.extra?.streamBaseUrl;

export const streamBaseUrl = typeof configuredStream === 'string' && configuredStream ? configuredStream : streamFallback;
