import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ScreenProps, Customer } from '../types/Customer';

const CustomerProfileScreen: React.FC<ScreenProps> = ({ navigation, route }) => {
  const customer: Customer = route.params.customer;

  const formatLastVisit = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hoje';
    if (diffDays === 1) return 'Há 1 dia';
    return `Há ${diffDays} dias`;
  };

  const addPoints = (amount: number) => {
    
    console.log(`Adicionando ${amount} pontos para ${customer.name}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{customer.name}</Text>
      
      <View style={styles.visitInfo}>
        <Text style={styles.visitCount}>{customer.visitCount} Visitas</Text>
        <Text style={styles.lastVisit}>
          Última visita {customer.lastVisit ? formatLastVisit(customer.lastVisit) : 'Nunca'}
        </Text>
      </View>
      
      <View style={styles.preferences}>
        <Text style={styles.preferencesTitle}>Gosta de comprar sorvetes e energéticos</Text>
      </View>
      
      <View style={styles.pointsContainer}>
        <View style={styles.points}>
          <Text style={styles.pointsValue}>{customer.points} pts</Text>
          <Text style={styles.pointsLabel}>Pontos totais</Text>
        </View>
        
        <View style={styles.points}>
          <Text style={styles.pointsValue}>230 Pts</Text>
          <Text style={styles.pointsLabel}>Pontos disponíveis</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.registerButton}>
        <Text style={styles.registerButtonText}>Registar compra</Text>
      </TouchableOpacity>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Resgatar oferta</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Promoções</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.addPointsContainer}>
        <Text style={styles.addPointsTitle}>Adicionar pontos</Text>
        <View style={styles.pointsButtons}>
          <TouchableOpacity style={styles.pointsButton} onPress={() => addPoints(10)}>
            <Text style={styles.pointsButtonText}>+10</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pointsButton} onPress={() => addPoints(50)}>
            <Text style={styles.pointsButtonText}>+50</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pointsButton} onPress={() => addPoints(100)}>
            <Text style={styles.pointsButtonText}>+100</Text>
          </TouchableOpacity>
        </View>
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
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  visitInfo: {
    marginBottom: 20,
    alignItems: 'center',
  },
  visitCount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  lastVisit: {
    fontSize: 14,
    color: '#666',
  },
  preferences: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 5,
  },
  preferencesTitle: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  pointsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  points: {
    alignItems: 'center',
  },
  pointsValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f5d27e',
  },
  pointsLabel: {
    fontSize: 14,
    color: '#666',
  },
  registerButton: {
    backgroundColor: '#f5d27e',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  registerButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#6c757d',
    borderRadius: 5,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  addPointsContainer: {
    marginBottom: 20,
  },
  addPointsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  pointsButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pointsButton: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5d27e',
    borderRadius: 5,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  pointsButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default CustomerProfileScreen;