import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useMotoControl } from '../../control/motoControl';
import { MaterialIcons } from '@expo/vector-icons';
import { globalStyles } from '../styles/main';

const MotoListView: React.FC<any> = () => {

  const {
    motoLista,
    apagar,
    navigateToMotoForm
  } = useMotoControl()

  return (
    <View style={globalStyles.greenContainer}>
      <Text>Lista de motos</Text>

      <FlatList
        data={motoLista}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <MaterialIcons name='delete' color='red' onPress={() => apagar(item.id)} />
            <Text style={styles.cardTitle}>Placa: {item.placa}</Text>
            <Text>Chassi: {item.chassi}</Text>
            {item.numMotor && <Text>Número Motor: {item.numMotor}</Text>}
            <Text>Patio ID: {item.patioId}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={globalStyles.blackButton} onPress={navigateToMotoForm}>
        Cadastrar moto
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#f5f5f5',
    margin: 8,
    padding: 12,
    borderRadius: 8,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
});

export { MotoListView }