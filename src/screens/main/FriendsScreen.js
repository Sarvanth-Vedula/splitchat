import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { theme } from '../../constants/theme';

export default function FriendsScreen({ navigation }) {
  const { friends, addFriend, settleUp } = useApp();
  
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [newFriendData, setNewFriendData] = useState({
    name: '',
    email: ''
  });

  const handleAddFriend = () => {
    if (!newFriendData.email.trim()) {
      Alert.alert('Error', 'Please enter an email address');
      return;
    }
    
    // Use the addFriend function from context
    const newFriend = addFriend({
      name: newFriendData.name || newFriendData.email.split('@')[0],
      email: newFriendData.email
    });
    
    setNewFriendData({ name: '', email: '' });
    setShowAddFriend(false);
    Alert.alert('Success', `${newFriend.name} added to your friends!`);
  };

  const handleSettleUp = (friend) => {
    if (friend.balance === 0) {
      Alert.alert('Info', `You're all settled up with ${friend.name}!`);
      return;
    }

    const amount = Math.abs(friend.balance);
    const isOwed = friend.balance > 0;
    
    Alert.alert(
      'Settle Up',
      `${isOwed ? 'Receive' : 'Send'} $${amount.toFixed(2)} ${isOwed ? 'from' : 'to'} ${friend.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Settle',
          onPress: () => {
            // Use the settleUp function from context
            settleUp(friend.id, friend.balance);
            Alert.alert('Success', `Settled up with ${friend.name}!`);
          }
        }
      ]
    );
  };

  const renderFriend = (friend) => (
    <View key={friend.id} style={styles.friendItem}>
      <View style={styles.friendAvatar}>
        <Text style={styles.avatarText}>{friend.avatar}</Text>
      </View>
      
      <View style={styles.friendInfo}>
        <Text style={styles.friendName}>{friend.name}</Text>
        <Text style={styles.friendEmail}>{friend.email}</Text>
        <Text style={styles.walletAddress}>{friend.walletAddress}</Text>
      </View>
      
      <View style={styles.friendBalance}>
        {friend.balance !== 0 && (
          <>
            <Text style={[
              styles.balanceAmount,
              friend.balance > 0 ? styles.positiveBalance : styles.negativeBalance
            ]}>
              {friend.balance > 0 ? '+' : ''}${Math.abs(friend.balance).toFixed(2)}
            </Text>
            <Text style={styles.balanceLabel}>
              {friend.balance > 0 ? 'owes you' : 'you owe'}
            </Text>
          </>
        )}
        {friend.balance === 0 && (
          <Text style={styles.settledText}>Settled up</Text>
        )}
        
        <TouchableOpacity
          style={[
            styles.settleButton,
            friend.balance === 0 && styles.settledButton
          ]}
          onPress={() => handleSettleUp(friend)}
        >
          <Text style={[
            styles.settleButtonText,
            friend.balance === 0 && styles.settledButtonText
          ]}>
            {friend.balance === 0 ? 'Settled' : 'Settle'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Calculate summary data
  const pendingSettlements = friends.filter(f => f.balance !== 0).length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Friends</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddFriend(true)}
        >
          <Ionicons name="person-add" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Summary */}
      <View style={styles.summaryCard}>
        <LinearGradient
          colors={theme.colors.primaryGradient}
          style={styles.summaryGradient}
        >
          <Text style={styles.summaryTitle}>Your Network</Text>
          <Text style={styles.summaryValue}>{friends.length} friends</Text>
          <Text style={styles.summarySubtext}>
            {pendingSettlements} pending settlements
          </Text>
        </LinearGradient>
      </View>

      {/* Friends List */}
      <ScrollView style={styles.friendsList} showsVerticalScrollIndicator={false}>
        {friends.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={60} color={theme.colors.textLight} />
            <Text style={styles.emptyTitle}>No Friends Yet</Text>
            <Text style={styles.emptySubtitle}>Add friends to start splitting expenses</Text>
          </View>
        ) : (
          friends.map(renderFriend)
        )}
      </ScrollView>

      {/* Add Friend Modal */}
      <Modal
        visible={showAddFriend}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddFriend(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Friend</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowAddFriend(false)}
              >
                <Ionicons name="close" size={24} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color={theme.colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Friend's name (optional)"
                value={newFriendData.name}
                onChangeText={(text) => setNewFriendData({...newFriendData, name: text})}
                placeholderTextColor={theme.colors.textLight}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color={theme.colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Friend's email or wallet address"
                value={newFriendData.email}
                onChangeText={(text) => setNewFriendData({...newFriendData, email: text})}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor={theme.colors.textLight}
              />
            </View>
            
            <TouchableOpacity style={styles.addFriendButton} onPress={handleAddFriend}>
              <LinearGradient
                colors={theme.colors.primaryGradient}
                style={styles.addFriendGradient}
              >
                <Text style={styles.addFriendText}>Add Friend</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.elevation.sm,
  },
  summaryCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    ...theme.elevation.md,
  },
  summaryGradient: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: theme.spacing.sm,
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  summarySubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  friendsList: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.lg,
  },
  emptySubtitle: {
    fontSize: 16,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    ...theme.elevation.sm,
  },
  friendAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: 2,
  },
  friendEmail: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  walletAddress: {
    fontSize: 12,
    color: theme.colors.textLight,
    fontFamily: 'monospace',
  },
  friendBalance: {
    alignItems: 'flex-end',
  },
  balanceAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  positiveBalance: {
    color: theme.colors.success,
  },
  negativeBalance: {
    color: theme.colors.secondary,
  },
  balanceLabel: {
    fontSize: 12,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.sm,
  },
  settledText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  settleButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary,
  },
  settledButton: {
    backgroundColor: theme.colors.surface,
  },
  settleButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  settledButtonText: {
    color: theme.colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    ...theme.elevation.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  closeButton: {
    padding: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  input: {
    flex: 1,
    height: 56,
    fontSize: 16,
    marginLeft: theme.spacing.sm,
    color: theme.colors.textPrimary,
  },
  addFriendButton: {
    borderRadius: theme.borderRadius.lg,
    ...theme.elevation.sm,
  },
  addFriendGradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  addFriendText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});

