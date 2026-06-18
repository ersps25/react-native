/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Text } from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';

// Margin Example
const marginExample = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'pink' }}>
        <Text
          style={{
            color: 'red',
            fontSize: 20,
            fontWeight: 'bold',
            borderRadius: 10,
            backgroundColor: 'yellow',
            paddingTop: 100,
            paddingBottom: 100,
            paddingLeft: 10,
            paddingRight: 10,
            marginLeft: 10,
            marginRight: 10,
            marginTop: 10,
            marginBottom: 10,
            zIndex: 3,
            position: 'relative',
          }}
        >
          Hello World 1
        </Text>

        <Text
          style={{
            color: 'red',
            marginLeft: 100,
            marginTop: 100,
            paddingTop: 50,
            paddingBottom: 100,
            paddingLeft: 50,
            paddingRight: 50,
            fontSize: 20,
            fontWeight: 'bold',
            backgroundColor: 'blue',
            zIndex: 4,
            position: 'relative',
          }}
        >
          Hello World 2
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default marginExample;
