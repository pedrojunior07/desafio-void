import AsyncStorage from '@react-native-async-storage/async-storage';
import { Customer } from '../types/Customer';

const CUSTOMERS_KEY = '@customers';

// Função para serializar datas ao salvar
const serializeCustomer = (customer: Customer): any => {
  return {
    ...customer,
    lastVisit: customer.lastVisit ? customer.lastVisit.toISOString() : null,
  };
};

// Função para desserializar datas ao carregar
const deserializeCustomer = (data: any): Customer => {
  return {
    ...data,
    lastVisit: data.lastVisit ? new Date(data.lastVisit) : undefined,
  };
};

export const useStorage = () => {
  const getCustomers = async (): Promise<Customer[]> => {
    try {
      const jsonValue = await AsyncStorage.getItem(CUSTOMERS_KEY);
      if (jsonValue != null) {
        const data = JSON.parse(jsonValue);
        return data.map(deserializeCustomer);
      }
      return [];
    } catch (e) {
      console.error('Error loading customers', e);
      return [];
    }
  };

  const saveCustomer = async (customer: Customer): Promise<boolean> => {
    try {
      const customers = await getCustomers();
      const existingIndex = customers.findIndex(c => c.phone === customer.phone);
      
      const serializedCustomer = serializeCustomer(customer);
      
      if (existingIndex >= 0) {
        customers[existingIndex] = serializedCustomer;
      } else {
        customers.push(serializedCustomer);
      }
      
      await AsyncStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
      return true;
    } catch (e) {
      console.error('Error saving customer', e);
      return false;
    }
  };

  const getCustomerByPhone = async (phone: string): Promise<Customer | null> => {
    try {
      const customers = await getCustomers();
      const customer = customers.find(c => c.phone === phone);
      return customer || null;
    } catch (e) {
      console.error('Error finding customer', e);
      return null;
    }
  };

  const addPointsToCustomer = async (phone: string, points: number): Promise<boolean> => {
    try {
      const customers = await getCustomers();
      const customerIndex = customers.findIndex(c => c.phone === phone);
      
      if (customerIndex >= 0) {
        customers[customerIndex].points += points;
        customers[customerIndex].lastVisit = new Date();
        customers[customerIndex].visitCount += 1;
        
        const serializedCustomers = customers.map(serializeCustomer);
        await AsyncStorage.setItem(CUSTOMERS_KEY, JSON.stringify(serializedCustomers));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Error adding points', e);
      return false;
    }
  };

  return { getCustomers, saveCustomer, getCustomerByPhone, addPointsToCustomer };
};