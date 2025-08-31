import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { theme } from '../../constants/theme';

export default function ActivityScreen({ navigation }) {
  const { activities, expenses } = useApp();

  const getActivityIcon = (type) => {
    switch (type) {
      case 'expense_added':
      case 'expense_updated':
        return 'receipt';
      case 'payment_received':
        return 'arrow-down';
      case 'payment_sent':
        return 'arrow-up';
      case 'group_created':
        return 'people';
      case 'friend_added':
        return 'person-add';
      default:
        return 'time';
    }
  };

  const getActivityDescription = (activity) => {
    switch (activity.type) {
      case 'expense_added':
        return `Added expense${activity.participants ? ` with ${activity.participants.join(', ')}` : ''}`;
      case 'expense_updated':
        return `Updated expense details`;
      case 'payment_received':
        return `Received $${activity.amount?.toFixed(2)}`;
      case 'payment_sent':
        return `Sent $${activity.amount?.toFixed(2)}`;
      case 'group_created':
        return `Created group${activity.participants ? ` with ${activity.participants.join(', ')}` : ''}`;
      case 'friend_added':
        return activity.description || 'Added new friend';
      default:
        return activity.description;
    }
  };

  const renderActivity = (activity) => (
    <TouchableOpacity 
      key={activity.id} 
      style={styles.activityItem}
      onPress={() => {
        if (activity.type.includes('expense')) {
          // Find the corresponding expense for detailed view
          const expense = expenses.find(e => e.description === activity.title);
          if (expense) {
            navigation.navigate('ExpenseDetail', { expense });
          }
        }
      }}
    >
      <View style={[styles.activityIcon, { backgroundColor: activity.color }]}>
        <Ionicons 
          name={getActivityIcon(activity.type)} 
          size={20} 
          color="white" 
        />
      </View>
      
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{activity.title}</Text>
        <Text style={styles.activityDescription}>
          {getActivityDescription(activity)}
        </Text>
        <Text style={styles.activityDate}>{activity.date}</Text>
      </View>
      
      {activity.amount && (
        <View style={styles.activityAmount}>
          <Text style={[
            styles.amountText,
            activity.type === 'payment_received' ? styles.positiveAmount : 
            activity.type === 'payment_sent' ? styles.negativeAmount : styles.neutralAmount
          ]}>
            {activity.type === 'payment_received' ? '+' : 
             activity.type === 'payment_sent' ? '-' : ''}
            ${activity.amount.toFixed(2)}
          </Text>
        </View>
      )}
      
      <Ionicons name="chevron-forward" size={16} color={theme.colors.textLight} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Activity</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={20} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Activity List */}
      <ScrollView style={styles.activityList} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
        </View>
        
        {activities.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="time-outline" size={60} color={theme.colors.textLight} />
            <Text style={styles.emptyTitle}>No Activity Yet</Text>
            <Text style={styles.emptySubtitle}>Your recent activity will appear here</Text>
          </View>
        ) : (
          <>
            {activities.map(renderActivity)}
            
            {/* Load More */}
            {activities.length > 5 && (
              <TouchableOpacity style={styles.loadMoreButton}>
                <Text style={styles.loadMoreText}>Load More</Text>
                <Ionicons name="refresh" size={16} color={theme.colors.primary} />
              </TouchableOpacity>
            )}
          </>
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
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.elevation.sm,
  },
  activityList: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  sectionHeader: {
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.xl,
    ...theme.elevation.sm,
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
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    ...theme.elevation.sm,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: 2,
  },
  activityDescription: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
    color: theme.colors.textLight,
  },
  activityAmount: {
    marginRight: theme.spacing.sm,
  },
  amountText: {
    fontSize: 14,
    fontWeight: '600',
  },
  positiveAmount: {
    color: theme.colors.success,
  },
  negativeAmount: {
    color: theme.colors.secondary,
  },
  neutralAmount: {
    color: theme.colors.textSecondary,
  },
  loadMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.lg,
    marginVertical: theme.spacing.lg,
  },
  loadMoreText: {
    fontSize: 16,
    color: theme.colors.primary,
    marginRight: theme.spacing.sm,
    fontWeight: '500',
  },
});