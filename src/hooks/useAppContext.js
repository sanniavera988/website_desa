import { useContext } from 'react';
import { AppContext } from '../context/AppContextDefinition';

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext harus digunakan dalam AppProvider');
  }
  return context;
}