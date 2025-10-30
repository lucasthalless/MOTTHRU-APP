import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Modal, StyleSheet } from 'react-native';
import { useMotoControl } from '../../control/motoControl';

const MotoFormView: React.FC<any> = ({ navigation }) => {
  const { moto, salvar, loading } = useMotoControl();

  return (
    <View style={styles.container}>
      <Modal visible={loading} transparent>
        <ActivityIndicator size="large" color="#fff" />
      </Modal>

      <Text style={styles.title}>Cadastrar nova moto</Text>

      <Text style={styles.label}>PLACA</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: ABC-1234"
        value={moto.placa}
      // onChangeText={txt => handlerInput(txt, 'placa')}
      />

      <Text style={styles.label}>CHASSI</Text>
      <TextInput
        style={styles.input}
        placeholder="Número do chassi"
        value={moto.chassi}
      // onChangeText={txt => handlerInput(txt, 'chassi')}
      />

      <Text style={styles.label}>NÚMERO DO MOTOR</Text>
      <TextInput
        style={styles.input}
        placeholder="Número do motor"
        value={moto.numMotor}
      // onChangeText={txt => handlerInput(txt, 'motor')}
      />

      {/* <Text style={styles.label}>STATUS</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={moto.} onValueChange={val => handlerInput(val, 'status')}>
          <Picker.Item label="Disponível" value="Disponível" />
          <Picker.Item label="Em manutenção" value="Em manutenção" />
          <Picker.Item label="Aguardando liberação" value="Aguardando liberação" />
          <Picker.Item label="Irreparável" value="Irreparável" />
        </Picker>
      </View> */}

      <TouchableOpacity style={styles.saveButton} onPress={salvar}>
        <Text style={styles.saveText}>Salvar moto</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.listButton} onPress={() => navigation.navigate('Listagem')}>
        <Text style={styles.listText}>Ir para a listageFm</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c8f41',
    padding: 20
  },
  title: {
    fontSize: 22, fontWeight: 'bold', color: 'white', marginBottom: 20

  },
  label: {
    fontSize: 14, fontWeight: '600', color: 'white', marginTop: 10

  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.2)', padding: 10, borderRadius: 8, color: 'white'

  },
  pickerWrapper: {
    backgroundColor: '#0a6f32',
    borderRadius: 8,
    marginTop: 5
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    marginTop: 20
  },
  saveText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  listButton: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 8,
    marginTop: 10
  },
  listText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
});

export { MotoFormView };
