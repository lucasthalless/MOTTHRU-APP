import { View, Text, Button, TextInput, ActivityIndicator, Modal, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useUsuarioControl } from '../control/usuarioControl';
import { loginStyles } from './styles/main';


const LoginView: React.FC<any> = (props: any) => {

  const {
    loading, usuario,
    handlerInput, login,
    navigateRegistro,
    mensagem, status
  } = useUsuarioControl();

  return (
    <View style={loginStyles.container}>
      <Modal visible={loading}>
        <ActivityIndicator size="large" />
      </Modal>

      <Image
        source={require('../assets/black-green-logo.png')}
        style={loginStyles.logo}
        resizeMode="contain"
      />

      <View style={loginStyles.card}>
        <Text style={loginStyles.title}>Login</Text>
        <Text style={{
          color: "white",
          fontSize: 16,
          marginBottom: 10,
        }}>
          Entre na conta para continuar
        </Text>
        <Text style={{
          color: status === "erro" ? "red" : "green",
          fontSize: 16,
          marginBottom: 10,
        }}>
          {mensagem}
        </Text>

        <View style={loginStyles.form}>
          <Text style={loginStyles.label}>E-MAIL</Text>
          <TextInput
            value={usuario.email}
            onChangeText={(txt: string) => handlerInput(txt, "email")}
          />

          <Text style={[loginStyles.label, { marginTop: 12 }]}>SENHA</Text>
          <View style={loginStyles.inputRow}>
            <TextInput
              value={usuario.senha}
              secureTextEntry={true}
              onChangeText={(txt: string) => handlerInput(txt, "senha")}
            />

            <TouchableOpacity
              style={loginStyles.eyeButton}
              activeOpacity={0.7}
            >
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={loginStyles.loginButton} onPress={login} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={loginStyles.loginButtonText}>Fazer login</Text>}
          </TouchableOpacity>


          <View style={loginStyles.registerRow}>
            <Text style={loginStyles.registerText}>Ainda não tem conta?</Text>
            <TouchableOpacity>
              <Text onPress={navigateRegistro}> Clique aqui para se cadastrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export { LoginView }