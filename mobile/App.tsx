import { useCallback, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { WebView, type WebViewNavigation } from 'react-native-webview';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const APP_URL = 'https://university-attendanc-w75w.bolt.host';

// A navigation away from the app host (like a CSV download) should go to
// the system browser, not load inside the shell.
function isExternalLink(url: string): boolean {
  if (!url.startsWith('http')) return false;
  return !url.startsWith(APP_URL);
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(false);
  const [webViewKey, setWebViewKey] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 15000);
    return () => clearTimeout(timeout);
  }, []);

  const handleNavigationState = (navState: WebViewNavigation) => {
    if (isExternalLink(navState.url)) return false;
    return true;
  };

  const handleError = useCallback(() => setError(true), []);

  const retry = useCallback(() => {
    setError(false);
    setIsLoading(true);
    setWebViewKey((key) => key + 1);
  }, []);

  if (error) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.offlineContainer}>
          <Text style={styles.offlineTitle}>No internet connection</Text>
          <Text style={styles.offlineMessage}>
            Check that Wi-Fi or mobile data is turned on, then try again.
          </Text>
          <Text style={styles.retryButton} onPress={retry}>
            Try Again
          </Text>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
        {isLoading && (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="#818CF8" />
            <Text style={styles.loaderText}>Loading AttendTrack…</Text>
          </View>
        )}
        <WebView
          key={webViewKey}
          source={{ uri: APP_URL }}
          style={styles.webview}
          onLoadEnd={() => setIsLoading(false)}
          onError={handleError}
          onRenderProcessGone={handleError}
          onNavigationStateChange={handleNavigationState}
          javaScriptEnabled
          domStorageEnabled
          allowsBackForwardNavigationGestures
          startInLoadingState={false}
          pullToRefreshEnabled
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => {
                setIsRefreshing(true);
                setWebViewKey((key) => key + 1);
                setIsRefreshing(false);
              }}
              tintColor="#ffffff"
            />
          }
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4F46E5',
  },
  webview: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F46E5',
    zIndex: 10,
  },
  loaderText: {
    color: '#ffffff',
    marginTop: 16,
    fontSize: 15,
    fontWeight: '600',
  },
  offlineContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: 32,
  },
  offlineTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  offlineMessage: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  retryButton: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '700',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderWidth: 2,
    borderColor: '#4F46E5',
    borderRadius: 12,
    overflow: 'hidden',
  },
});
