import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import LoginView from './view/Login';
import { MainNavigator } from './navegacao/navigationDefinition';
// import RegisterView from './view/RegisterView';
import { MainContext } from './contexto/mainContext';
import { useState } from 'react';
// import ProfileView from './view/ProfileView';

const { Screen, Navigator } = MainNavigator;

export default function App() {

  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);

  const fecharSessao = () => {
    setToken(null);
    setEmail(null);
  }

  return (
    <MainContext.Provider value={{
      token, setToken, email, setEmail, fecharSessao
    }}>
      <NavigationContainer>
        <View style={styles.container}>
          <Text>MOTTHRU</Text>
          <StatusBar style="auto" />
          <Navigator initialRouteName="Entrar" screenOptions={{ headerShown: false }}>
            <Screen name="Entrar" component={LoginView} />
            {/* <Screen name="Registrar" component={RegisterView} /> */}
          </Navigator>
        </View>
      </NavigationContainer>
    </MainContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
});