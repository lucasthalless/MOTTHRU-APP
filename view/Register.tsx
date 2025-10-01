import { View, Text, TextInput, ActivityIndicator, Modal, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useUsuarioControl } from '../control/usuarioControl';
import { loginStyles as styles } from './styles/main';

const RegisterView: React.FC<any> = (props: any) => {
  const {
    loading, usuario,
    handlerInput, register,
    navigateLogin,
    status, mensagem
  } = useUsuarioControl();

  return (
    <View style={styles.container}>
      <Modal visible={loading}>
        <ActivityIndicator size="large" />
      </Modal>

      <View style={styles.card}>
        <Text style={styles.title}>Cadastro</Text>
        <Text style={{
          color: "white",
          fontSize: 16,
          marginBottom: 10,
        }}>
          Faça seu cadastro para continuar
        </Text>
        <Text style={{
          color: status === "erro" ? "red" : "green",
          fontSize: 16,
          marginBottom: 10,
        }}>
          {mensagem}
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>E-MAIL</Text>
          <TextInput
            value={usuario.email}
            onChangeText={(txt: string) => handlerInput(txt, "email")}
          />

          <Text style={[styles.label, { marginTop: 12 }]}>SENHA</Text>
          <View style={styles.inputRow}>
            <TextInput
              value={usuario.senha}
              secureTextEntry={true}
              onChangeText={(txt: string) => handlerInput(txt, "senha")}
            />

            <TouchableOpacity
              style={styles.eyeButton}
              activeOpacity={0.7}
            >
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={register} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginButtonText}>Fazer cadastro</Text>}
          </TouchableOpacity>


          <View style={styles.registerRow}>
            <Text style={styles.registerText}>Já tem uma conta?</Text>
            <TouchableOpacity>
              <Text onPress={navigateLogin}> Clique aqui para fazer login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export { RegisterView }