import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useMotoControl } from '../../control/motoControl';

const PatioView: React.FC<any> = () => {

  const { motoLista } = useMotoControl()

  return (
    <View style={styles.container}>
      <Text>Patio </Text>

      <Text style={{ fontSize: 28 }}>{motoLista.length}</Text>
      <Text>motos liberadas para locação</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c8f41',
  }
});

export { PatioView }