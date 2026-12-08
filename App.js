import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, Alert, Platform, Image } from 'react-native';



function showAlert(message) {
  if (Platform.OS === 'web') {
    window.alert(message);
  } else {
    Alert.alert(message);
  }
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
              <Button
          title="Press me"
          onPress={() => showAlert('Simple Button pressed')}
        />
        <Image 
        style={styles.stretch}
        source={require('./assets/Body-pain-2-copy-e16.png')}
        />
        <Text>Испытайте радость в создании приложения</Text>  
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stretch: {
    width: 200, // Обязательно задайте ширину
    height: 200, // Обязательно задайте высоту
    resizeMode: 'stretch',
  },
});
