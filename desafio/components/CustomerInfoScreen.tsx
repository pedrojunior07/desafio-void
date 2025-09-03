import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView } from 'react-native';
import { ScreenProps } from '../types/Customer';

const CustomerInfoScreen: React.FC<ScreenProps> = ({ navigation, route }) => {
  const { phone, email } = route.params;
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | undefined>();

  const handleContinue = () => {
    if (name) {
      navigation.navigate('Confirmation', {
        phone,
        email,
        name,
        birthDate: birthDate || undefined,
        gender
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Novo Cliente</Text>
      
      <Text style={styles.sectionTitle}>Nome completo</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Introduza o nome completo"
      />
      
      <Text style={styles.sectionTitle}>Data de nascimento (opcional)</Text>
      <TextInput
        style={styles.input}
        value={birthDate}
        onChangeText={setBirthDate}
        placeholder="Introduza a data de nascimento"
      />
      
      <Text style={styles.sectionTitle}>Gênero</Text>
      <View style={styles.genderContainer}>
        <TouchableOpacity 
          style={[styles.genderButton, gender === 'male' && styles.genderSelected]}
          onPress={() => setGender('male')}
        >
          <Text style={styles.genderText}>Homem</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.genderButton, gender === 'female' && styles.genderSelected]}
          onPress={() => setGender('female')}
        >
          <Text style={styles.genderText}>Mulher</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.sectionTitle}>Quer receber SMS</Text>
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={[styles.button, name ? styles.buttonActive : styles.buttonDisabled]} 
          onPress={handleContinue}
          disabled={!name}
        >
          <Text style={styles.buttonText}>Continuar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.buttonCancel} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 15,
    fontSize: 16,
    marginBottom: 10,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  genderButton: {
    flex: 1,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  genderSelected: {
    backgroundColor: '#f5d27e',
    borderColor: '#161615ff',
  },
  genderText: {
    color: '#000',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 20,
  },
  button: {
    padding: 15,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: '#f5d27e',
  },
  buttonDisabled: {
    backgroundColor: '#f5d27e',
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

export default CustomerInfoScreen;