import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { ScreenProps } from '../types/Customer';
import { useStorage } from '../hooks/useStorage';

const SearchScreen: React.FC<ScreenProps> = ({ navigation }) => {
  const [searchPhone, setSearchPhone] = useState('');
  const { getCustomerByPhone } = useStorage();

  const handleSearch = async () => {
    if (searchPhone.length >= 9) {
      const customer = await getCustomerByPhone(searchPhone);
   
   
      navigation.navigate('ScanResult', { phone: searchPhone, customer });
    }
  };

  const handleNumberPress = (num: string) => {
    if (searchPhone.length < 9) {
      setSearchPhone(prev => prev + num);
    }
  };

  const handleDelete = () => {
    setSearchPhone(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setSearchPhone('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scannear </Text>
      <Text style={styles.subtitle}>Introduza o nº de Telefone</Text>
      
      <View style={styles.phoneInputContainer}>
        <TextInput
          style={styles.phoneInput}
          value={searchPhone}
          editable={false}
          placeholder="Introduza nº de celular"
        />
        {searchPhone.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>×</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={[styles.button, searchPhone.length >= 9 ? styles.buttonActive : styles.buttonDisabled]} 
          onPress={handleSearch}
          disabled={searchPhone.length < 9}
        >
          <Text style={styles.buttonText}>Pesquisar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.buttonCancel} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
      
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
      
      <TouchableOpacity 
        style={styles.newClientLink}
        onPress={() => navigation.navigate('PhoneInput')}
      >
        <Text style={styles.newClientLinkText}>Criar novo cliente</Text>
      </TouchableOpacity>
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
  phoneInputContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  phoneInput: {
    borderWidth: 1,
    borderColor: '#f5d27e',
    borderRadius: 5,
    padding: 15,
    fontSize: 18,
    textAlign: 'center',
    paddingRight: 40, // Espaço para o botão de limpar
  },
  clearButton: {
    position: 'absolute',
    right: 10,
    top: '50%',
    marginTop: -12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f5d27e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
    flex: 1,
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
    marginBottom: 20,
  },
  keypadButton: {
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f5d27e',
    borderRadius: 5,
    margin: 5,
  },
  keypadText: {
    fontSize: 24,
  },
  newClientLink: {
    padding: 15,
    alignItems: 'center',
  },
  newClientLinkText: {
    color: '#f5d27e',
    fontSize: 16,
  },
});

export default SearchScreen;