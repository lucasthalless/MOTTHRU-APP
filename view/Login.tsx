import { View, Text, Button, ActivityIndicator, Modal, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUsuarioControl } from '../control/usuarioControl';
import { loginStyles, globalStyles } from './styles/main';
import Input from './components/Input';


const LoginView: React.FC<any> = (props: any) => {

  const {
    loading, usuario,
    handlerInput, login, exibirSenha, setExibirSenha,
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
        resizeMode='contain'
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
          <Input
            value={usuario.email}
            onChangeText={(txt: string) => handlerInput(txt, "email")}
          />

          <Text style={loginStyles.label}>SENHA</Text>
          <View style={loginStyles.inputRow}>
            <Input
              value={usuario.senha}
              secureTextEntry={!exibirSenha}
              onChangeText={(txt: string) => handlerInput(txt, "senha")}
            />

            <TouchableOpacity
              style={loginStyles.eyeButton}
              activeOpacity={0.7}
              onPress={() => setExibirSenha(!exibirSenha)}
            >
              <Ionicons name={!exibirSenha ? 'eye' : 'eye-off'} size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={globalStyles.blackButton} onPress={login} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={loginStyles.loginButtonText}>Fazer login</Text>}
          </TouchableOpacity>


          <View style={loginStyles.registerRow}>
            <Text style={loginStyles.registerText}>Ainda não tem conta?</Text>
            <TouchableOpacity>
              <Text onPress={navigateRegistro}>Clique aqui para se cadastrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export { LoginView }