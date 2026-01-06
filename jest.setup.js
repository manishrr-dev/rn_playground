// Mock react-native-worklets FIRST (before reanimated)
// For TypeScript projects:
jest.mock('react-native-worklets', () =>
  require('react-native-worklets/src/mock'),
);

// Official react-native-reanimated test setup
require('react-native-reanimated').setUpTests();

// Mock react-native-safe-area-context
jest.mock('react-native-safe-area-context', () => {
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 390, height: 844 };
  const React = require('react');
  const { View } = require('react-native');

  const SafeAreaContext = React.createContext({
    insets: inset,
    frame,
  });

  const SafeAreaProvider = ({ children, initialMetrics }) => {
    return React.createElement(
      SafeAreaContext.Provider,
      {
        value: {
          insets: initialMetrics?.insets || inset,
          frame: initialMetrics?.frame || frame,
        },
      },
      children,
    );
  };

  const SafeAreaView = ({ children, style }) =>
    React.createElement(View, { style }, children);

  return {
    SafeAreaContext,
    SafeAreaProvider,
    SafeAreaView,
    SafeAreaFrameContext: SafeAreaContext,
    SafeAreaInsetsContext: SafeAreaContext,
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => frame,
    initialWindowMetrics: { insets: inset, frame },
  };
});

// Mock react-native-screens
jest.mock('react-native-screens', () => {
  const React = require('react');
  const { View } = require('react-native');

  const NativeScreensContext = React.createContext({
    usesNewAndroidHeaderHeightImplementation: false,
  });

  return {
    enableScreens: jest.fn(),
    screensEnabled: jest.fn(() => true),
    Screen: View,
    ScreenContainer: View,
    NativeScreen: View,
    NativeScreenContainer: View,
    ScreenStack: View,
    ScreenStackHeaderConfig: View,
    ScreenStackHeaderSubview: View,
    ScreenStackHeaderBackButtonImage: View,
    ScreenStackHeaderSearchBarView: View,
    SearchBar: View,
    NativeScreensContext,
    useScreens: jest.fn(),
    useTransitionProgress: jest.fn(() => ({
      progress: { value: 1 },
      closing: { value: 0 },
      goingForward: { value: 1 },
    })),
  };
});

// Mock react-native-gesture-handler
jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native').View;
  return {
    GestureHandlerRootView: View,
    PanGestureHandler: View,
    TapGestureHandler: View,
    State: {},
    Directions: {},
    gestureHandlerRootHOC: component => component,
  };
});

// Mock @react-navigation/native-stack to avoid native screen dependencies
jest.mock('@react-navigation/native-stack', () => {
  const React = require('react');
  const { View } = require('react-native');

  const createNativeStackNavigator = () => ({
    Navigator: ({ children }) =>
      React.createElement(View, { testID: 'navigator' }, children),
    Screen: ({ name, component: Component }) =>
      React.createElement(View, { testID: `screen-${name}`, key: name }, [
        React.createElement(Component, { key: name }),
      ]),
  });

  return {
    createNativeStackNavigator,
  };
});
