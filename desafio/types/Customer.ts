export interface Customer {
  id: string;
  phone: string;
  email: string;
  name: string;
  birthDate?: string;
  gender?: 'male' | 'female';
  points: number;
  lastVisit?: Date;
  visitCount: number;
  preferences?: string;
}

export type ScreenProps = {
  navigation: any;
  route?: any;
};