import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, ActivityIndicator, ScrollView,SectionList, StyleSheet, Text, View, Alert, Platform, Image } from 'react-native';

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];

const Item = ({title}) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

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
              <FlatList
        data={DATA}
        renderItem={({item}) => <Item title={item.title} />}
        keyExtractor={item => item.id}
      />
      <ScrollView style={styles.scrollView}>
      <StatusBar style="auto" />

        <Image 
        style={styles.stretch}
        source={require('./assets/Body-pain-2-copy-e16.png')}
        />
                      <Button
          title="Press me"
          onPress={() => showAlert('Simple Button pressed')}
        />
        <Text>Испытайте радость в создании приложения</Text>
              <ActivityIndicator />
      <ActivityIndicator size="large" />
      <ActivityIndicator size="small" color="#0000ff" />
      <ActivityIndicator size="large" color="#00ff00" />
        <Text style={styles.text}>
    Регулярная утренняя зарядка пробуждает организм, улучшает кровообращение
    и помогает зарядиться энергией на весь предстоящий день. Всего десять
    минут легкой разминки снимают мышечное напряжение, развивают гибкость
    суставов и укрепляют сердечно-сосудистую систему. Забота о здоровье
    начинается с простых ежедневных привычек, которые приносят радость и
    легкость движений. Сделайте глубокий вдох, потянитесь и начните свой путь
    к отличному самочувствию прямо сейчас, шаг за шагом укрепляя свое тело.</Text>
    
        
      </ScrollView>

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
    text: {
    fontSize: 42,
    padding: 12,
  },
    buttonsContainer: {
    padding: 10,
  },
  textStyle: {
    textAlign: 'center',
    marginBottom: 8,
  },
    title: {
    fontSize: 32,
  },
  
});
