import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Moto } from '../../model/moto';

const mockMotos: Moto[] = [
  { id: 1, placa: 'ABC1234', chassi: '12345678901234567', numMotor: 'MTR12345', patioId: 1 },
  { id: 2, placa: 'XYZ9876', chassi: '98765432109876543', numMotor: 'MTR67890', patioId: 2 },
];

const MotoListView: React.FC<any> = () => {
  return (
    <View style={styles.container}>
      <Text>Lista de motos</Text>

      <FlatList
        data={mockMotos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Placa: {item.placa}</Text>
            <Text>Chassi: {item.chassi}</Text>
            {item.numMotor && <Text>Número Motor: {item.numMotor}</Text>}
            <Text>Patio ID: {item.patioId}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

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