import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState({
    id: 1,
    username: 'Demo User',
    email: 'demo@cryptosplit.com',
    walletAddress: '0x1234...5678',
    memberSince: 'January 2025'
  });

  // Friends state
  const [friends, setFriends] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john@email.com',
      balance: 0, // Will be calculated dynamically
      avatar: 'J',
      walletAddress: '0x1234...5678'
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah@email.com',
      balance: 0,
      avatar: 'S',
      walletAddress: '0xabcd...efgh'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@email.com',
      balance: 0,
      avatar: 'M',
      walletAddress: '0x9876...5432'
    },
    {
      id: 4,
      name: 'Emma Davis',
      email: 'emma@email.com',
      balance: 0,
      avatar: 'E',
      walletAddress: '0xfedc...ba98'
    }
  ]);

  // Expenses state
  const [expenses, setExpenses] = useState([]);

  // Groups state
  const [groups, setGroups] = useState([
    {
      id: 1,
      name: 'Weekend Trip',
      description: 'Cabin rental and activities',
      members: [1, 2, 3], // friend IDs
      totalExpenses: 0,
      yourBalance: 0,
      color: '#667eea',
      icon: 'airplane',
      expenses: []
    },
    {
      id: 2,
      name: 'Roommates',
      description: 'Shared apartment expenses',
      members: [4], // Emma
      totalExpenses: 0,
      yourBalance: 0,
      color: '#764ba2',
      icon: 'home',
      expenses: []
    }
  ]);

  // Activities state
  const [activities, setActivities] = useState([]);

  // Calculate balances dynamically
  const calculateBalances = () => {
    const friendBalances = {};
    friends.forEach(friend => {
      friendBalances[friend.id] = 0;
    });

    expenses.forEach(expense => {
      const splitAmount = expense.amount / (expense.splitWith.length + 1);
      
      if (expense.paidBy === 'You') {
        // You paid, others owe you
        expense.splitWith.forEach(friendName => {
          const friend = friends.find(f => f.name === friendName);
          if (friend) {
            friendBalances[friend.id] += splitAmount; // They owe you (positive for you)
          }
        });
      } else {
        // Friend paid, you owe them
        const paidByFriend = friends.find(f => f.name === expense.paidBy);
        if (paidByFriend && expense.splitWith.includes('You')) {
          friendBalances[paidByFriend.id] -= splitAmount; // You owe them (negative for you)
        }
      }
    });

    // Update friends with calculated balances
    setFriends(prevFriends => 
      prevFriends.map(friend => ({
        ...friend,
        balance: friendBalances[friend.id] || 0
      }))
    );
  };

  // Calculate total balance for dashboard
  const getTotalBalance = () => {
    const totalOwed = friends.reduce((sum, friend) => sum + Math.max(friend.balance, 0), 0);
    const totalOwing = friends.reduce((sum, friend) => sum + Math.max(-friend.balance, 0), 0);
    const netBalance = totalOwed - totalOwing;

    return { totalOwed, totalOwing, netBalance };
  };

  // Add expense
  const addExpense = (expenseData) => {
    const newExpense = {
      id: expenses.length + 1,
      ...expenseData,
      date: new Date().toISOString(),
      dateFormatted: 'Just now'
    };

    setExpenses(prev => [newExpense, ...prev]);

    // Add activity
    const newActivity = {
      id: activities.length + 1,
      type: 'expense_added',
      title: expenseData.description,
      description: 'You added an expense',
      amount: expenseData.amount,
      participants: expenseData.splitWith,
      date: 'Just now',
      icon: getCategoryIcon(expenseData.category),
      color: '#00D4AA'
    };

    setActivities(prev => [newActivity, ...prev]);

    return newExpense;
  };

  // Add friend
  const addFriend = (friendData) => {
    const newFriend = {
      id: friends.length + 1,
      name: friendData.name || 'New Friend',
      email: friendData.email,
      balance: 0,
      avatar: (friendData.name || friendData.email).charAt(0).toUpperCase(),
      walletAddress: '0x0000...0000'
    };

    setFriends(prev => [...prev, newFriend]);

    // Add activity
    const newActivity = {
      id: activities.length + 1,
      type: 'friend_added',
      title: 'New Friend Added',
      description: `You added ${newFriend.name}`,
      date: 'Just now',
      icon: 'person-add',
      color: '#4ECDC4'
    };

    setActivities(prev => [newActivity, ...prev]);

    return newFriend;
  };

  // Create group
  const createGroup = (groupData) => {
    const newGroup = {
      id: groups.length + 1,
      ...groupData,
      members: [],
      totalExpenses: 0,
      yourBalance: 0,
      color: '#00D4AA',
      icon: 'people',
      expenses: []
    };

    setGroups(prev => [...prev, newGroup]);

    // Add activity
    const newActivity = {
      id: activities.length + 1,
      type: 'group_created',
      title: groupData.name,
      description: 'You created a new group',
      date: 'Just now',
      icon: 'people',
      color: '#00D4AA'
    };

    setActivities(prev => [newActivity, ...prev]);

    return newGroup;
  };

  // Settle up with friend
  const settleUp = (friendId, amount) => {
    setFriends(prev => 
      prev.map(friend => 
        friend.id === friendId 
          ? { ...friend, balance: 0 }
          : friend
      )
    );

    const friend = friends.find(f => f.id === friendId);
    const isReceiving = amount > 0;

    // Add activity
    const newActivity = {
      id: activities.length + 1,
      type: isReceiving ? 'payment_received' : 'payment_sent',
      title: `Payment ${isReceiving ? 'from' : 'to'} ${friend?.name}`,
      description: `Settlement completed`,
      amount: Math.abs(amount),
      date: 'Just now',
      icon: isReceiving ? 'arrow-down' : 'arrow-up',
      color: isReceiving ? '#00D4AA' : '#FF6B6B'
    };

    setActivities(prev => [newActivity, ...prev]);
  };

  // Get category icon
  const getCategoryIcon = (categoryId) => {
    const iconMap = {
      'food': 'restaurant',
      'transport': 'car',
      'entertainment': 'game-controller',
      'shopping': 'bag',
      'utilities': 'home',
      'other': 'ellipsis-horizontal'
    };
    return iconMap[categoryId] || 'receipt';
  };

  // Get recent expenses for dashboard
  const getRecentExpenses = () => {
    return expenses.slice(0, 5).map(expense => ({
      ...expense,
      type: expense.paidBy === 'You' ? 'owed' : 'owing',
      icon: getCategoryIcon(expense.category)
    }));
  };

  // Load user data from AsyncStorage
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userData = await AsyncStorage.multiGet(['username', 'userEmail']);
        const [username, email] = userData.map(([key, value]) => value);
        
        if (username || email) {
          setUser(prev => ({
            ...prev,
            username: username || prev.username,
            email: email || prev.email
          }));
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };

    loadUserData();
  }, []);

  // Recalculate balances when expenses change
  useEffect(() => {
    calculateBalances();
  }, [expenses]);

  const value = {
    // State
    user,
    friends,
    expenses,
    groups,
    activities,
    
    // Computed values
    totalBalance: getTotalBalance(),
    recentExpenses: getRecentExpenses(),
    
    // Actions
    addExpense,
    addFriend,
    createGroup,
    settleUp,
    setUser,
    
    // Utilities
    getCategoryIcon
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};