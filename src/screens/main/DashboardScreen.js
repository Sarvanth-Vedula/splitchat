import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { theme } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
  const { user, totalBalance, recentExpenses } = useApp();

  const handleAddExpense = () => {
    navigation.navigate('AddExpenseModal');
  };

  const handleViewProfile = () => {
    navigation.navigate('Profile');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning!</Text>
            <Text style={styles.username}>{user.username}</Text>
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={handleViewProfile}>
            <LinearGradient
              colors={theme.colors.primaryGradient}
              style={styles.profileGradient}
            >
              <Text style={styles.profileInitial}>
                {user.username.charAt(0).toUpperCase()}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Balance Overview */}
        <View style={styles.balanceCard}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.balanceGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.balanceTitle}>Your Balance</Text>
            <Text style={styles.netAmount}>
              ${Math.abs(totalBalance.netBalance).toFixed(2)}
            </Text>
            <Text style={styles.balanceStatus}>
              {totalBalance.netBalance >= 0 ? 'You are owed overall' : 'You owe overall'}
            </Text>
            
            <View style={styles.balanceDetails}>
              <View style={styles.balanceItem}>
                <Text style={styles.balanceLabel}>Total owed to you</Text>
                <Text style={styles.balanceValue}>+${totalBalance.totalOwed.toFixed(2)}</Text>
              </View>
              <View style={styles.balanceItem}>
                <Text style={styles.balanceLabel}>You owe</Text>
                <Text style={styles.balanceValue}>-${totalBalance.totalOwing.toFixed(2)}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleAddExpense}>
            <LinearGradient
              colors={theme.colors.primaryGradient}
              style={styles.actionGradient}
            >
              <Ionicons name="add" size={24} color="white" />
              <Text style={styles.actionText}>Add Expense</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Friends')}
          >
            <LinearGradient
              colors={['#FF6B6B', '#EE5A52']}
              style={styles.actionGradient}
            >
              <Ionicons name="people" size={24} color="white" />
              <Text style={styles.actionText}>Settle Up</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Activity')}>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          
          {recentExpenses.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="receipt-outline" size={48} color={theme.colors.textLight} />
              <Text style={styles.emptyTitle}>No expenses yet</Text>
              <Text style={styles.emptySubtitle}>Add your first expense to get started!</Text>
            </View>
          ) : (
            recentExpenses.map((expense) => (
              <ExpenseItem key={expense.id} expense={expense} navigation={navigation} />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const ExpenseItem = ({ expense, navigation }) => {
  const formatDate = (dateString) => {
    if (expense.dateFormatted) return expense.dateFormatted;
    
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <TouchableOpacity 
      style={styles.expenseItem}
      onPress={() => navigation.navigate('ExpenseDetail', { expense })}
    >
      <View style={styles.expenseIcon}>
        <Ionicons name={expense.icon} size={20} color={theme.colors.primary} />
      </View>
      
      <View style={styles.expenseContent}>
        <Text style={styles.expenseTitle}>{expense.description}</Text>
        <Text style={styles.expenseParticipants}>
          with {expense.splitWith.join(', ')}
        </Text>
        <Text style={styles.expenseDate}>{formatDate(expense.date)}</Text>
      </View>
      
      <View style={styles.expenseAmount}>
        <Text style={[
          styles.amountText,
          expense.type === 'owed' ? styles.owedAmount : styles.owingAmount
        ]}>
          {expense.type === 'owed' ? '+' : '-'}${expense.amount.toFixed(2)}
        </Text>
        <Text style={styles.amountLabel}>
          {expense.type === 'owed' ? 'you are owed' : 'you owe'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  greeting: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  profileButton: {
    borderRadius: 25,
    ...theme.elevation.sm,
  },
  profileGradient: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  balanceCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    ...theme.elevation.md,
  },
  balanceGradient: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
  },
  balanceTitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: theme.spacing.sm,
  },
  netAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  balanceStatus: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: theme.spacing.lg,
  },
  balanceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balanceItem: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  balanceValue: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginTop: 2,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: theme.spacing.xs,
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
  section: {
    paddingHorizontal: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  seeAllText: {
    fontSize: 16,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    ...theme.elevation.sm,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.colors.textLight,
    marginTop: theme.spacing.xs,
  },
  expenseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    ...theme.elevation.sm,
  },
  expenseIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  expenseContent: {
    flex: 1,
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: 2,
  },
  expenseParticipants: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  expenseDate: {
    fontSize: 12,
    color: theme.colors.textLight,
  },
  expenseAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  owedAmount: {
    color: theme.colors.success,
  },
  owingAmount: {
    color: theme.colors.secondary,
  },
  amountLabel: {
    fontSize: 12,
    color: theme.colors.textLight,
    marginTop: 2,
  },
});