import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { theme } from '../../constants/theme';

export default function AddExpenseScreen({ navigation }) {
  const { friends, addExpense } = useApp();
  
  const [expenseData, setExpenseData] = useState({
    description: '',
    amount: '',
    category: '',
    paidBy: 'You',
    splitWith: [],
    notes: ''
  });

  const categories = [
    { id: 'food', name: 'Food & Dining', icon: 'restaurant', color: '#FF6B6B' },
    { id: 'transport', name: 'Transportation', icon: 'car', color: '#4ECDC4' },
    { id: 'entertainment', name: 'Entertainment', icon: 'game-controller', color: '#45B7D1' },
    { id: 'shopping', name: 'Shopping', icon: 'bag', color: '#96CEB4' },
    { id: 'utilities', name: 'Utilities', icon: 'home', color: '#FFEAA7' },
    { id: 'other', name: 'Other', icon: 'ellipsis-horizontal', color: '#DDA0DD' },
  ];

  const updateExpenseData = (field, value) => {
    setExpenseData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleFriendSelection = (friendId) => {
    const friend = friends.find(f => f.id === friendId);
    if (!friend) return;

    const isSelected = expenseData.splitWith.includes(friend.name);
    
    const updatedSplitWith = isSelected 
      ? expenseData.splitWith.filter(name => name !== friend.name)
      : [...expenseData.splitWith, friend.name];
    
    updateExpenseData('splitWith', updatedSplitWith);
  };

  const handleSaveExpense = () => {
    if (!expenseData.description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }
    
    if (!expenseData.amount || parseFloat(expenseData.amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    
    if (expenseData.splitWith.length === 0) {
      Alert.alert('Error', 'Please select at least one person to split with');
      return;
    }

    if (!expenseData.category) {
      Alert.alert('Error', 'Please select a category');
      return;
    }

    // Add expense using context
    const newExpense = addExpense({
      description: expenseData.description,
      amount: parseFloat(expenseData.amount),
      category: expenseData.category,
      paidBy: expenseData.paidBy,
      splitWith: expenseData.splitWith,
      notes: expenseData.notes
    });

    Alert.alert(
      'Expense Added!',
      `${expenseData.description} - ${expenseData.amount}`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Expense</Text>
        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSaveExpense}
        >
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Amount Input */}
        <View style={styles.amountSection}>
          <LinearGradient
            colors={theme.colors.primaryGradient}
            style={styles.amountGradient}
          >
            <Text style={styles.amountLabel}>Amount</Text>
            <View style={styles.amountInput}>
              <Text style={styles.currencySymbol}>$</Text>
              <TextInput
                style={styles.amountValue}
                value={expenseData.amount}
                onChangeText={(text) => updateExpenseData('amount', text)}
                keyboardType="decimal-pad"
                placeholder="0.00"
                placeholderTextColor="rgba(255, 255, 255, 0.7)"
              />
            </View>
          </LinearGradient>
        </View>

        {/* Description */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Description</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="document-text" size={20} color={theme.colors.textSecondary} />
            <TextInput
              style={styles.input}
              value={expenseData.description}
              onChangeText={(text) => updateExpenseData('description', text)}
              placeholder="What was this expense for?"
              placeholderTextColor={theme.colors.textLight}
            />
          </View>
        </View>

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category</Text>
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryItem,
                  expenseData.category === category.id && styles.selectedCategory
                ]}
                onPress={() => updateExpenseData('category', category.id)}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Ionicons name={category.icon} size={20} color="white" />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Split With */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Split with</Text>
          <View style={styles.friendsList}>
            {friends.map((friend) => (
              <TouchableOpacity
                key={friend.id}
                style={[
                  styles.friendItem,
                  expenseData.splitWith.includes(friend.name) && styles.selectedFriend
                ]}
                onPress={() => toggleFriendSelection(friend.id)}
              >
                <View style={styles.friendAvatar}>
                  <Text style={styles.friendInitial}>
                    {friend.avatar}
                  </Text>
                </View>
                <Text style={styles.friendName}>{friend.name}</Text>
                <View style={[
                  styles.checkbox,
                  expenseData.splitWith.includes(friend.name) && styles.checkedBox
                ]}>
                  {expenseData.splitWith.includes(friend.name) && (
                    <Ionicons name="checkmark" size={16} color="white" />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notes */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Notes (Optional)</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="chatbox" size={20} color={theme.colors.textSecondary} />
            <TextInput
              style={styles.input}
              value={expenseData.notes}
              onChangeText={(text) => updateExpenseData('notes', text)}
              placeholder="Add any additional notes..."
              placeholderTextColor={theme.colors.textLight}
              multiline
            />
          </View>
        </View>

        {/* Split Preview */}
        {expenseData.amount && expenseData.splitWith.length > 0 && (
          <View style={styles.splitPreview}>
            <Text style={styles.sectionTitle}>Split Preview</Text>
            <View style={styles.splitCard}>
              <Text style={styles.splitText}>
                Each person pays: ${(parseFloat(expenseData.amount || 0) / (expenseData.splitWith.length + 1)).toFixed(2)}
              </Text>
              <Text style={styles.splitDetails}>
                Split between {expenseData.splitWith.length + 1} people
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  content: {
    flex: 1,
  },
  amountSection: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
  },
  amountGradient: {
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: theme.spacing.md,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginRight: theme.spacing.sm,
  },
  amountValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    minWidth: 100,
  },
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  inputSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    ...theme.elevation.sm,
  },
  input: {
    flex: 1,
    height: 56,
    fontSize: 16,
    marginLeft: theme.spacing.sm,
    color: theme.colors.textPrimary,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '48%',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    ...theme.elevation.sm,
  },
  selectedCategory: {
    borderColor: theme.colors.primary,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '500',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  friendsList: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    ...theme.elevation.sm,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  selectedFriend: {
    backgroundColor: theme.colors.surface,
  },
  friendAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  friendInitial: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  friendName: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedBox: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  splitPreview: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  splitCard: {
    backgroundColor: 'white',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    ...theme.elevation.sm,
  },
  splitText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  splitDetails: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});