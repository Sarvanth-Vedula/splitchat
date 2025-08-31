import { useState, useEffect } from 'react';
import { useReactiveClient } from '@dynamic-labs/react-hooks';
import { dynamicClient } from '../services/dynamicClient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuth = () => {
  const { auth } = useReactiveClient(dynamicClient);
  const [isInitializing, setIsInitializing] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  // Check if user is authenticated
  const isAuthenticated = auth?.token && auth?.authenticatedUser;

  useEffect(() => {
    initializeAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      setupUserProfile();
    } else {
      setUserProfile(null);
    }
  }, [isAuthenticated, auth?.authenticatedUser]);

  const initializeAuth = async () => {
    try {
      // Dynamic handles token persistence automatically
      setIsInitializing(false);
    } catch (error) {
      console.error('Auth initialization error:', error);
      setIsInitializing(false);
    }
  };

  const setupUserProfile = async () => {
    if (!auth?.authenticatedUser) return;

    const user = auth.authenticatedUser;
    const profile = {
      id: user.id || 'dynamic-user',
      username: user.alias || user.email?.split('@')[0] || 'User',
      email: user.email || 'user@cryptosplit.com',
      walletAddress: user.primaryWallet?.address || '0x0000...0000',
      walletType: user.primaryWallet?.connector || 'Unknown',
      memberSince: new Date().toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric' 
      }),
      avatar: (user.alias || user.email || 'U').charAt(0).toUpperCase()
    };

    setUserProfile(profile);

    // Store in AsyncStorage for app context
    try {
      await AsyncStorage.multiSet([
        ['userProfile', JSON.stringify(profile)],
        ['lastLoginTime', new Date().toISOString()]
      ]);
    } catch (error) {
      console.error('Error storing user profile:', error);
    }
  };

  const logout = async () => {
    try {
      // Logout from Dynamic
      await dynamicClient.auth.logout();
      
      // Clear local storage
      await AsyncStorage.multiRemove([
        'userProfile',
        'lastLoginTime'
      ]);

      setUserProfile(null);
      
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  const getWalletInfo = () => {
    if (!auth?.authenticatedUser?.primaryWallet) return null;
    
    const wallet = auth.authenticatedUser.primaryWallet;
    return {
      address: wallet.address,
      connector: wallet.connector,
      chain: wallet.network || 'Unknown',
      balance: wallet.balance || '0.00'
    };
  };

  const switchWallet = async () => {
    try {
      await dynamicClient.ui.auth.show();
      return { success: true };
    } catch (error) {
      console.error('Switch wallet error:', error);
      return { success: false, error: error.message };
    }
  };

  return {
    // State
    isAuthenticated,
    isInitializing,
    userProfile,
    authToken: auth?.token,
    
    // User info
    user: auth?.authenticatedUser,
    walletInfo: getWalletInfo(),
    
    // Actions
    logout,
    switchWallet,
    
    // Raw auth for advanced usage
    auth
  };
};