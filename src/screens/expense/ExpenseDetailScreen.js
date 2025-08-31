import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../constants/theme';

export default function ExpenseDetailScreen({ navigation, route }) {
  const expense = route?.params?.expense || {
    id: 1,
    title: 'Dinner at The Plaza',
    amount: 85.50,
    category: 'Food & Dining',
    paidBy: 'You',
    participants: ['John Smith', 'Sarah Wilson', 'Mike Johnson'],
    date: '2 days ago',
    icon: 'restaurant',
    notes: 'Great dinner with friends!'
  };

  const [splits] = useState([
    { name: 'You', amount: 21.38, status: 'paid', avatar: 'Y' },
    { name: 'John Smith', amount: 21.38, status: 'pending', avatar: 'J' },
    { name: 'Sarah Wilson', amount: 21.38, status: 'pending', avatar: 'S' },
    { name: 'Mike Johnson', amount: 21.36, status: 'pending', avatar: 'M' },
  ]);

  const handleSettleUp = (person) => {
    if (person.status === 'paid') return;
    
    Alert.alert(
      'Settle Up',
      `Send payment request to ${person.name} for $${person.amount.toFixed(2)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send Request',
          onPress: () => {
            Alert.alert('Request Sent', `Payment request sent to ${person.name}!`);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <View style={styles.headerCard}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.headerGradient}
          >
            <View style={styles.expenseIcon}>
              <Ionicons name={expense.icon} size={32} color="white" />
            </View>
            
            <Text style={styles.expenseTitle}>{expense.title}</Text>
            <Text style={styles.expenseAmount}>${expense.amount.toFixed(2)}</Text>
            <Text style={styles.expenseDate}>{expense.date}</Text>
          </LinearGradient>
        </View>

        {/* Expense Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Category</Text>
              <Text style={styles.infoValue}>{expense.category}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Paid by</Text>
              <Text style={styles.infoValue}>{expense.paidBy}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Split between</Text>
              <Text style={styles.infoValue}>{splits.length} people</Text>
            </View>
            {expense.notes && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Notes</Text>
                <Text style={styles.infoValue}>{expense.notes}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Split Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Split Breakdown</Text>
          <View style={styles.splitsList}>
            {splits.map((person, index) => (
              <View key={index} style={styles.splitItem}>
                <View style={styles.personInfo}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{person.avatar}</Text>
                  </View>
                  <View style={styles.personDetails}>
                    <Text style={styles.personName}>{person.name}</Text>
                    <Text style={[
                      styles.personStatus,
                      person.status === 'paid' ? styles.paidStatus : styles.pendingStatus
                    ]}>
                      {person.status === 'paid' ? 'Paid' : 'Pending'}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.splitAmount}>
                  <Text style={styles.amountValue}>${person.amount.toFixed(2)}</Text>
                  <TouchableOpacity
                    style={[
                      styles.settleButton,
                      person.status === 'paid' && styles.settleButtonDisabled
                    ]}
                    onPress={() => handleSettleUp(person)}
                    disabled={person.status === 'paid'}
                  >
                    <Text style={[
                      styles.settleButtonText,
                      person.status === 'paid' && styles.settleButtonTextDisabled
                    ]}>
                      {person.status === 'paid' ? 'Settled' : 'Request'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity style={styles.primaryAction}>
            <LinearGradient
              colors={theme.colors.primaryGradient}
              style={styles.actionGradient}
            >
              <Ionicons name="send" size={20} color="white" />
              <Text style={styles.actionText}>Send Reminders</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerCard: {
    margin: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    ...theme.elevation.md,
  },
  headerGradient: {
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    alignItems: 'center',
  },
  expenseIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  expenseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  expenseAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  expenseDate: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    ...theme.elevation.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  infoLabel: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  splitsList: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    ...theme.elevation.sm,
  },
  splitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  personInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  personDetails: {
    flex: 1,
  },
  personName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  personStatus: {
    fontSize: 14,
    marginTop: 2,
  },
  paidStatus: {
    color: theme.colors.success,
  },
  pendingStatus: {
    color: theme.colors.warning,
  },
  splitAmount: {
    alignItems: 'flex-end',
  },
  amountValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  settleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary,
  },
  settleButtonDisabled: {
    backgroundColor: theme.colors.surface,
  },
  settleButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  settleButtonTextDisabled: {
    color: theme.colors.textSecondary,
  },
  actionsSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  primaryAction: {
    borderRadius: theme.borderRadius.lg,
    ...theme.elevation.sm,
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: theme.borderRadius.lg,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: theme.spacing.sm,
  },
});