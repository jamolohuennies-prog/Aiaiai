/* eslint-disable no-undef */
/* eslint-disable @react-native/no-deep-imports */

jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native/Libraries/Components/View/View');
  return {
    GestureHandlerRootView: View,
  };
});

jest.mock('react-native-svg', () => {
  return {
    Svg: 'Svg',
    Circle: 'Circle',
    Rect: 'Rect',
    Line: 'Line',
  };
});

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const View = require('react-native/Libraries/Components/View/View');
  return {
    SafeAreaProvider: ({ children }) => React.createElement(View, {}, children),
    SafeAreaView: View,
  };
});

global.requestAnimationFrame = (cb) => {
  return setTimeout(cb, 0);
};

global.cancelAnimationFrame = (id) => {
  clearTimeout(id);
};
