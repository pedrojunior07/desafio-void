import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ScreenProps, Customer } from '../types/Customer';
import { useStorage } from '../hooks/useStorage';

const ConfirmationScreen: React.FC<ScreenProps> = ({ navigation, route }) => {
  const { phone, email, name, birthDate, gender } = route.params;
  const { saveCustomer } = useStorage();

  const handleConfirm = async () => {
    const newCustomer: Customer = {
      id: Date.now().toString(),
      phone,
      email,
      name,
      birthDate,
      gender,
      points: 0,
      visitCount: 0,
      lastVisit: new Date()
    };

    const success = await saveCustomer(newCustomer);
    
    if (success) {
      navigation.navigate('CustomerProfile', { customer: newCustomer });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Cliente</Text>
      
      <View style={styles.infoContainer}>
        <Text style={styles.infoLabel}>Número de celular</Text>
        <Text style={styles.infoValue}>{phone}</Text>
        
        <Text style={styles.infoLabel}>Email</Text>
        <Text style={styles.infoValue}>{email}</Text>
        
        <Text style={styles.infoLabel}>Nome</Text>
        <Text style={styles.infoValue}>{name}</Text>
        
        {birthDate && (
          <>
            <Text style={styles.infoLabel}>Data de Nascimento</Text>
            <Text style={styles.infoValue}>{birthDate}</Text>
          </>
        )}
      </View>
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={styles.buttonConfirm} 
          onPress={handleConfirm}
        >
          <Text style={styles.buttonText}>Confirmar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.buttonCancel} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoContainer: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 5,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  infoValue: {
    fontSize: 16,
    marginBottom: 10,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonConfirm: {
    padding: 15,
    borderRadius: 5,
    backgroundColor: '#f5d27e',
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  buttonCancel: {
    padding: 15,
    borderRadius: 5,
    backgroundColor: '#ccc',
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ConfirmationScreen;