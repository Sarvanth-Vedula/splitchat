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

export default function GroupsScreen({ navigation }) {
  const { groups, createGroup } = useApp();
  
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [newGroupData, setNewGroupData] = useState({
    name: '',
    description: ''
  });

  const handleCreateGroup = () => {
    if (!newGroupData.name.trim()) {
      Alert.alert('Error', 'Please enter a group name');
      return;
    }
    
    const newGroup = createGroup({
      name: newGroupData.name,
      description: newGroupData.description || 'New group'
    });
    
    setNewGroupData({ name: '', description: '' });
    setShowCreateGroup(false);
    Alert.alert('Success', `${newGroup.name} created!`);
  };

  const renderGroup = (group) => (
    <TouchableOpacity 
      key={group.id} 
      style={styles.groupItem}
      onPress={() => navigation.navigate('ExpenseDetail', { group })}
    >
      <LinearGradient
        colors={[group.color, group.color + '90']}
        style={styles.groupGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.groupHeader}>
          <View style={styles.groupIconContainer}>
            <Ionicons name={group.icon} size={24} color="white" />
          </View>
          <View style={styles.groupInfo}>
            <Text style={styles.groupName}>{group.name}</Text>
            <Text style={styles.groupDescription}>{group.description}</Text>
          </View>
          <View style={styles.groupBalance}>
            <Text style={[
              styles.balanceAmount,
              group.yourBalance >= 0 ? styles.positiveBalance : styles.negativeBalance
            ]}>
              {group.yourBalance >= 0 ? '+' : ''}${Math.abs(group.yourBalance).toFixed(2)}
            </Text>
          </View>
        </View>
        
        <View style={styles.groupStats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{group.members.length}</Text>
            <Text style={styles.statLabel}>members</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>${group.totalExpenses.toFixed(0)}</Text>
            <Text style={styles.statLabel}>total spent</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>
              {group.yourBalance >= 0 ? 'owed' : 'owe'}
            </Text>
            <Text style={styles.statLabel}>you {group.yourBalance >= 0 ? 'are' : ''}</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Groups</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowCreateGroup(true)}
        >
          <Ionicons name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.groupsList} showsVerticalScrollIndicator={false}>
        {groups.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={60} color={theme.colors.textLight} />
            <Text style={styles.emptyTitle}>No Groups Yet</Text>
            <Text style={styles.emptySubtitle}>Create your first group to start splitting expenses</Text>
          </View>
        ) : (
          groups.map(renderGroup)
        )}
      </ScrollView>

      <Modal
        visible={showCreateGroup}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCreateGroup(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create Group</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowCreateGroup(false)}
              >
                <Ionicons name="close" size={24} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.inputContainer}>
              <Ionicons name="people-outline" size={20} color={theme.colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Group name"
                value={newGroupData.name}
                onChangeText={(text) => setNewGroupData({...newGroupData, name: text})}
                placeholderTextColor={theme.colors.textLight}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Ionicons name="document-text-outline" size={20} color={theme.colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Description (optional)"
                value={newGroupData.description}
                onChangeText={(text) => setNewGroupData({...newGroupData, description: text})}
                placeholderTextColor={theme.colors.textLight}
              />
            </View>
            
            <TouchableOpacity style={styles.createGroupButton} onPress={handleCreateGroup}>
              <LinearGradient
                colors={theme.colors.primaryGradient}
                style={styles.createGroupGradient}
              >
                <Text style={styles.createGroupText}>Create Group</Text>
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
  groupsList: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  groupItem: {
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    ...theme.elevation.md,
  },
  groupGradient: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  groupIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 2,
  },
  groupDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  groupBalance: {
    alignItems: 'flex-end',
  },
  balanceAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  positiveBalance: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  negativeBalance: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  groupStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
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
  createGroupButton: {
    borderRadius: theme.borderRadius.lg,
    ...theme.elevation.sm,
  },
  createGroupGradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  createGroupText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});