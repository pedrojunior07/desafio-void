import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { ScreenProps, Customer } from '../types/Customer';
import { useStorage } from '../hooks/useStorage';

interface ScanResultScreenProps 
extends ScreenProps {
  route: {
    params: {
     
     
        phone: string;
      customer?: Customer;
    };
  };
}

const ScanResultScreen: React.FC<ScanResultScreenProps> = ({ navigation, route }) => {
  const { phone, customer } = route
    .params;
  const { addPointsToCustomer } = useStorage();

  const handleAddPoints = async (points: number) => {
    if (customer) {
      const success = await addPointsToCustomer(customer.phone, points);
      if (success) {
        Alert.alert('Sucesso', 
            `${points} pontos adicionados com sucesso!`);
            navigation.replace('ScanResult', { 
          phone, 
          
          customer: { ...customer, points: customer.points + points } 
        });
      } else {
        Alert.alert('Erro', 'Não foi possível adicionar pontos.');
      }
    }
  };

  const handleCreateNewCustomer = () => {
    navigation.navigate('PhoneInput', { preFilledPhone: phone });
  };

  if (!customer) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Cliente Não Encontrado</Text>
        <Text style={styles.subtitle}>Número: {phone}</Text>
        
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Erro</Text>
          <Text style={styles.notFoundMessage}>
            Não foi encontrado nenhum cliente com este número de telefone.
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.createButton}
          onPress={handleCreateNewCustomer}
        >
          <Text style={styles.createButtonText}>Criar Novo Cliente</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const formatLastVisit = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    // const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hoje';
    if (diffDays === 1) return 'Há 1 dia';
    return `Há ${diffDays} dias`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cliente Encontrado</Text>
      
      <View style={styles.customerInfo}>
        <Text style={styles.customerName}>{customer.name}</Text>
        <Text style={styles.customerDetail}>Telefone: {customer.phone}</Text>
        <Text style={styles.customerDetail}>Email: {customer.email}</Text>
        {customer.birthDate && (
          <Text style={styles.customerDetail}>Nascimento: {customer.birthDate}</Text>
        )}
        
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{customer.visitCount}</Text>
            <Text style={styles.statLabel}>Visitas</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{customer.points}</Text>
            <Text style={styles.statLabel}>Pontos</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>
              {customer.lastVisit ? formatLastVisit(customer.lastVisit) : 'Nunca'}
            </Text>
            <Text style={styles.statLabel}>Última visita</Text>
          </View>
        </View>
      </View>
      
      <Text style={styles.sectionTitle}>Adicionar Pontos</Text>
      <View style={styles.pointsButtons}>
        <TouchableOpacity 
          style={styles.pointButton}
          onPress={() => handleAddPoints(10)}
        >
          <Text style={styles.pointButtonText}>+10</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.pointButton}
          onPress={() => handleAddPoints(50)}
        >
          <Text style={styles.pointButtonText}>+50</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.pointButton}
          onPress={() => handleAddPoints(100)}
        >
          <Text style={styles.pointButtonText}>+100</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Voltar</Text>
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
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#666',
  },
  notFoundContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  notFoundText: {
    fontSize: 50,
    marginBottom: 20,
  },
  notFoundMessage: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  customerInfo: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 5,
  },
  customerName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  customerDetail: {
    fontSize: 16,
    marginBottom: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f5d27e',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  pointsButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  pointButton: {
    padding: 15,
    backgroundColor: '#f5d27e',
    borderRadius: 5,
    minWidth: 80,
    alignItems: 'center',
  },
  pointButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  createButton: {
    backgroundColor: '#f5d27e',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
  },
  createButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  backButton: {
    padding: 15,
    backgroundColor: '#6c757d',
    borderRadius: 5,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ScanResultScreen;