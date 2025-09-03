import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ScreenProps } from '../types/Customer';
import Icon from "react-native-vector-icons/MaterialIcons";
const HomeScreen: React.FC<ScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.companyName}>Petromoc</Text>
             </View>
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={styles.scanButton}
          onPress={() => navigation.navigate('Search')}
        >
          <View style={styles.scanIcon}>
       <Icon name="credit-card" size={30} color="#000" />
             <Text style={styles.scanButtonText}>Fazer SCAN</Text>
          </View>
         
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.newClientButton}
          onPress={() => navigation.navigate('PhoneInput')}
        >
         <Icon name="person" size={40} color="#333" />
          <Text style={styles.newClientButtonText}>Novo Cliente</Text>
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
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 50,
  },
  companyName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f5d27e',
    marginBottom: 5,
  },
  userName: {
    fontSize: 18,
    color: '#666',
  },
  buttonsContainer: {
    marginBottom: 100,
    alignItems: 'center',
  },
  scanButton: {
    alignItems: 'center',
    marginBottom: 30,
  },
  scanIcon: {
    width: 320,
    height: 140,
    borderRadius: 11
    ,
    backgroundColor: '#f5d27e',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 250,
  },
  scanIconText: {
    fontSize: 36,
  },
  scanButtonText: {
    fontSize: 18,
    color: '#0c0d0eff',
    fontWeight: 'bold',
    
  },
  newClientButton: {
    backgroundColor: '#f5d27e',
    paddingVertical: 10
    ,
    paddingHorizontal: 40,
    borderRadius: 10
    ,
    width: '100%',
    alignItems: 'center'
  
  },
  newClientButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
 
 
  },
});

export default HomeScreen;