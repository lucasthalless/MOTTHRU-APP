import { View, Text, Button, TextInput, ActivityIndicator, Modal, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useUsuarioControl } from '../control/usuarioControl';


const { width, height } = Dimensions.get('window');

const LoginView: React.FC<any> = (props: any) => {
  const { loading, usuario,
    handlerInput, login,
    navigateRegistro,
    mensagem, usuarioErro, status } = useUsuarioControl();

  return (
    <View style={styles.container}>
      <Modal visible={loading}>
        <ActivityIndicator size="large" />
      </Modal>

      <Image
        source={require('../assets/white-green-logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>
        <Text style={{
          color: status === "erro" ? "red" : "green",
          fontSize: 16,
          marginBottom: 10,
        }}>
          {mensagem}
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>E-MAIL</Text>
          <TextInput value={usuario.email} secureTextEntry={true}
            onChangeText={(txt: string) => handlerInput(txt, "email")} />

          <Text style={[styles.label, { marginTop: 12 }]}>SENHA</Text>
          <View style={styles.inputRow}>
            <TextInput value={usuario.senha} secureTextEntry={true}
              onChangeText={(txt: string) => handlerInput(txt, "senha")} />

            <TouchableOpacity
              style={styles.eyeButton}
              activeOpacity={0.7}
            >
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={login}>
            <Text style={styles.loginButtonText}>Fazer login</Text>
          </TouchableOpacity>

          <View style={styles.registerRow}>
            <Text style={styles.registerText}>Ainda não tem conta?</Text>
            <TouchableOpacity>
              <Text onPress={navigateRegistro}> Clique aqui para se cadastrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const GREEN = '#2f8b3a';
const LIGHT_GREEN = 'rgba(255,255,255,0.18)';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1, backgroundColor: '#ffffff' },

  logoContainer: {
    alignItems: 'center',
    marginTop: Math.round(height * 0.06),
    marginBottom: 8,
  },
  logo: {
    width: width * 0.6,
    height: 80,
  },

  card: {
    flex: 1,
    backgroundColor: GREEN,
    marginTop: 18,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 28,
    paddingHorizontal: 24,
    // sombra (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    // elevação android
    elevation: 6,
  },

  title: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 20,
  },

  form: {
    marginTop: 8,
  },

  label: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: 1,
  },

  input: {
    height: 48,
    backgroundColor: LIGHT_GREEN,
    borderRadius: 14,
    paddingHorizontal: 14,
    color: '#fff',
    marginBottom: 12,
    fontSize: 15,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  eyeButton: {
    marginLeft: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loginButton: {
    height: 48,
    backgroundColor: '#000000',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  registerRow: {
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
  },
  registerLink: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 13,
    fontWeight: '700',
  },
});

export { LoginView }