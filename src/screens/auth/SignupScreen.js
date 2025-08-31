import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from '../../constants/theme';

export default function SignupScreen({ navigation, onAuthSuccess }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
  });
  const [isConnecting, setIsConnecting] = useState(false);

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignUp = async () => {
    if (!formData.username.trim() || !formData.email.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsConnecting(true);
    
    // Simulate signup delay then authenticate
    setTimeout(async () => {
      try {
        await AsyncStorage.multiSet([
          ['authToken', 'static-auth-token'],
          ['userEmail', formData.email],
          ['username', formData.username],
        ]);
        
        if (onAuthSuccess) {
          onAuthSuccess();
        }
      } catch (error) {
        console.error('Signup error:', error);
      } finally {
        setIsConnecting(false);
      }
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <LinearGradient colors={['#FFFFFF', '#F8F9FA']} style={styles.gradient}>
            <View style={styles.header}>
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
              <View style={styles.logoContainer}>
                <Ionicons name="wallet" size={40} color={theme.colors.primary} />
              </View>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Set up your crypto splitting account</Text>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color={theme.colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Choose a username"
                  value={formData.username}
                  onChangeText={(text) => updateFormData('username', text)}
                  autoCapitalize="none"
                  placeholderTextColor={theme.colors.textLight}
                />
              </View>

              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={20} color={theme.colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  value={formData.email}
                  onChangeText={(text) => updateFormData('email', text)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor={theme.colors.textLight}
                />
              </View>

              <TouchableOpacity 
                style={[styles.signupButton, isConnecting && styles.connectingButton]} 
                onPress={handleSignUp}
                disabled={isConnecting}
                activeOpacity={0.8}
              >
                <LinearGradient colors={theme.colors.primaryGradient} style={styles.buttonGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                  {isConnecting ? (
                    <>
                      <View style={styles.loadingDots}>
                        <View style={[styles.dot, styles.dot1]} />
                        <View style={[styles.dot, styles.dot2]} />
                        <View style={[styles.dot, styles.dot3]} />
                      </View>
                      <Text style={styles.buttonText}>Creating Account...</Text>
                    </>
                  ) : (
                    <>
                      <Ionicons name="wallet-outline" size={20} color="white" />
                      <Text style={styles.buttonText}>Connect Wallet & Sign Up</Text>
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              <View style={styles.termsContainer}>
                <Text style={styles.termsText}>By signing up, you agree to our Terms of Service and Privacy Policy</Text>
              </View>

              <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginText}>Already have an account? <Text style={styles.loginLink}>Sign in</Text></Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Add the same styles as before but simplified
const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  scrollView: { flex: 1 },
  gradient: { flex: 1, paddingHorizontal: theme.spacing.lg, minHeight: '100%' },
  header: { alignItems: 'center', paddingTop: 20, paddingBottom: 40, position: 'relative' },
  backButton: { position: 'absolute', left: 0, top: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.surface, justifyContent: 'center', alignItems: 'center', ...theme.elevation.sm },
  logoContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: theme.colors.surface, justifyContent: 'center', alignItems: 'center', marginBottom: theme.spacing.lg, marginTop: 40, ...theme.elevation.sm },
  title: { fontSize: 28, fontWeight: 'bold', color: theme.colors.textPrimary, marginBottom: theme.spacing.sm },
  subtitle: { fontSize: 16, color: theme.colors.textSecondary, textAlign: 'center' },
  form: { flex: 1, paddingTop: theme.spacing.xl },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderRadius: theme.borderRadius.lg, paddingHorizontal: theme.spacing.md, marginBottom: theme.spacing.lg, borderWidth: 1, borderColor: theme.colors.borderLight, ...theme.elevation.sm },
  input: { flex: 1, height: 56, fontSize: 16, marginLeft: theme.spacing.sm, color: theme.colors.textPrimary },
  signupButton: { borderRadius: theme.borderRadius.lg, marginBottom: theme.spacing.md, ...theme.elevation.md },
  connectingButton: { opacity: 0.8 },
  buttonGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, paddingHorizontal: 24, borderRadius: theme.borderRadius.lg },
  buttonText: { fontSize: 16, fontWeight: '600', color: 'white', marginLeft: theme.spacing.sm },
  loadingDots: { flexDirection: 'row', marginRight: theme.spacing.sm },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'white', marginHorizontal: 2, opacity: 0.4 },
  dot1: { opacity: 1 }, dot2: { opacity: 0.7 }, dot3: { opacity: 0.4 },
  termsContainer: { marginBottom: theme.spacing.lg },
  termsText: { fontSize: 12, color: theme.colors.textLight, textAlign: 'center', lineHeight: 16 },
  loginButton: { alignItems: 'center', paddingVertical: theme.spacing.md, marginBottom: theme.spacing.xl },
  loginText: { fontSize: 16, color: theme.colors.textSecondary },
  loginLink: { color: theme.colors.primary, fontWeight: '600' }
});