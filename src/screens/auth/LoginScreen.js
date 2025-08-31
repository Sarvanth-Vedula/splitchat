import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';
import { useReactiveClient } from '@dynamic-labs/react-hooks';
import { dynamicClient } from '../../services/dynamicClient';

export default function LoginScreen({ navigation }) {
  const { auth } = useReactiveClient(dynamicClient);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleSignIn = async () => {
    setIsConnecting(true);
    
    Alert.alert(
      'Connect Wallet',
      'Choose your wallet:',
      [
        {
          text: 'MetaMask',
          onPress: () => connectMetaMask()
        },
        {
          text: 'WalletConnect',
          onPress: () => connectWalletConnect()
        },
        {
          text: 'Try Dynamic Modal',
          onPress: () => tryDynamicModal()
        },
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => setIsConnecting(false)
        }
      ]
    );
  };

  const connectMetaMask = async () => {
    try {
      const metamaskUrl = 'metamask://wc?uri=';
      const canOpen = await Linking.canOpenURL('metamask://');
      
      if (canOpen) {
        console.log('Opening MetaMask...');
        await Linking.openURL('metamask://');
      } else {
        // Try web fallback
        const webUrl = 'https://metamask.app.link/dapp/cryptosplit.app';
        await Linking.openURL(webUrl);
      }
    } catch (error) {
      console.error('MetaMask connection error:', error);
      Alert.alert('Error', 'Could not open MetaMask');
    }
    setIsConnecting(false);
  };

  const connectWalletConnect = async () => {
    try {
      // Try to trigger WalletConnect directly
      console.log('Attempting WalletConnect...');
      
      // Generate a basic WalletConnect URI (normally Dynamic would do this)
      const wcUri = 'wc:00e46b69-d0cc-4b3e-b6a2-cee442f97188@1?bridge=https%3A%2F%2Fbridge.walletconnect.org&key=91303dedf64285cbbaf9120f6e9d160a5c8aa3deb67017a3874cd272323f48ae';
      
      await Linking.openURL(wcUri);
    } catch (error) {
      console.error('WalletConnect error:', error);
      Alert.alert('Error', 'WalletConnect failed');
    }
    setIsConnecting(false);
  };

  const tryDynamicModal = async () => {
    try {
      console.log('Trying Dynamic modal...');
      await dynamicClient.ui.auth.show();
    } catch (error) {
      console.error('Dynamic modal error:', error);
      Alert.alert('Error', 'Dynamic modal failed to open');
    }
    setIsConnecting(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to CryptoSplit</Text>
      <Text style={styles.subtitle}>Connect your wallet to get started</Text>
      
      <TouchableOpacity 
        onPress={handleSignIn} 
        style={[styles.button, isConnecting && styles.buttonDisabled]}
        disabled={isConnecting}
      >
        <Text style={styles.buttonText}>
          {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        </Text>
      </TouchableOpacity>
      
      <Text style={styles.debug}>
        Auth Status: {auth?.token ? 'Connected' : 'Not Connected'}
      </Text>
      
      {auth?.authenticatedUser && (
        <View style={styles.userInfo}>
          <Text>Connected!</Text>
          <Text>Address: {auth.authenticatedUser.primaryWallet?.address}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
    color: '#666',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  debug: {
    marginTop: 20,
    fontSize: 12,
    color: '#999',
  },
  userInfo: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
});