import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { ScreenProps } from '../types/Customer';

const PhoneInputScreen: React.FC<ScreenProps> = ({ navigation }) => {
  const [phone, setPhone] = useState('');


  
  const handleNumberPress = (num: string) => {
    if (phone.length < 9) {
      setPhone(prev => prev + num);
    }
  };

  const handleDelete = () => {
    setPhone(prev => prev.slice(0, -1));
  };

  const handleContinue = () => {
    if (phone.length >= 9) {
      navigation.navigate('EmailInput', { phone });
    }
  };

  return (
    <View style={styles.container}>
    
      <Text style={styles.subtitle}>Introduz o nº de celular</Text>
      
      <TextInput
        style={styles.phoneInput}
        value={phone}
        editable={false}
        placeholder="Introduza nº de celular"
      />
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={[styles.button, phone.length >= 9 ? styles.buttonActive : styles.buttonDisabled]} 
          onPress={handleContinue}
          disabled={phone.length < 9}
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
      
      <View style={styles.keypad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map(num => (
          <TouchableOpacity 
            key={num} 
            style={styles.keypadButton}
            onPress={() => handleNumberPress(num.toString())}
          >
            <Text style={styles.keypadText}>{num}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity 
          style={styles.keypadButton} 
          onPress={handleDelete}
        >
          <Text style={styles.keypadText}>⌫</Text>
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
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  phoneInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 15,
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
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
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  keypadButton: {
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    margin: 5,
  },
  keypadText: {
    fontSize: 20,
  },
});

export default PhoneInputScreen;