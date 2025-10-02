import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { LoginView } from './view/Login';
import { MainNavigator } from './navigation/navigationDefinition';
// import RegisterView from './view/RegisterView';
import { MainContext } from './context/mainContext';
import { useState } from 'react';
import { RegisterView } from './view/Register';
import { BottomTabs } from './navigation/homeBottomTabs';
import { ThemeProvider } from './context/themeContext';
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
      <ThemeProvider>
        <NavigationContainer>
          <View style={styles.container}>
            <StatusBar style="auto" />
            <Navigator initialRouteName="Entrar" screenOptions={{ headerShown: false }}>
              <Screen name="Entrar" component={LoginView} />
              <Screen name="Home" component={BottomTabs} />
              <Screen name="Registrar" component={RegisterView} />
            </Navigator>
          </View>
        </NavigationContainer>
      </ThemeProvider>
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