import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { ScreenProps } from '../types/Customer';

const EmailInputScreen: React.FC<ScreenProps> = ({ navigation, route }) => {
  const [email, setEmail] = useState('');
  const { phone } = route.params;

  const handleContinue =
   () => {
    if (email.includes('@')) {
      navigation.navigate('CustomerInfo', { phone, email });
    }
  };

  return (    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Novo Cliente</Text>
        <Text style={styles.subtitle}>Introduz o email</Text>
        
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Introduza o email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={[styles.button, email.includes('@') ? styles.buttonActive : styles.buttonDisabled]} 
            onPress={handleContinue}
            disabled={!email.includes('@')}
          >
            <Text style={styles.buttonText}>Continuar</Text>
          </TouchableOpacity>
          
         
        </View>
         <TouchableOpacity 
            style={styles.buttonCancel} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.buttonText}>Cancelar</Text>
          </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#f5d27e',
    borderRadius: 5,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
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
     marginHorizontal: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default EmailInputScreen;