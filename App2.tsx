/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import MyText from './components/MyText/MyText';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';

// Margin Example
const marginExample = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'pink' }}>
       <MyText />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default marginExample;
