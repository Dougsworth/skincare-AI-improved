import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const ProfileScreen = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [dataSync, setDataSync] = useState(false);

  const styles = createStyles(isDarkMode);

  const profileStats = [
    { label: 'Days Streak', value: '14', icon: 'local-fire-department' },
    { label: 'Products Used', value: '8', icon: 'shopping-bag' },
    { label: 'Routines Completed', value: '28', icon: 'check-circle' },
  ];

  const menuItems = [
    { id: 1, title: 'Skin Analysis', icon: 'face', hasArrow: true },
    { id: 2, title: 'Routine History', icon: 'history', hasArrow: true },
    { id: 3, title: 'Favorites', icon: 'favorite', hasArrow: true },
    { id: 4, title: 'Help & Support', icon: 'help-outline', hasArrow: true },
    { id: 5, title: 'About', icon: 'info-outline', hasArrow: true },
  ];

  const handleMenuPress = (itemId: number) => {
    const item = menuItems.find(i => i.id === itemId);
    Alert.alert('Coming Soon', `${item?.title} feature will be available in the next update!`);
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => console.log('Signed out') }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Icon name="person" size={40} color="#FF6B9D" />
          </View>
        </View>
        <Text style={styles.userName}>Sarah Johnson</Text>
        <Text style={styles.userEmail}>sarah.j@example.com</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>Your Progress</Text>
        <View style={styles.statsGrid}>
          {profileStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Icon name={stat.icon} size={24} color="#FF6B9D" />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Settings</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Icon name="notifications" size={20} color={isDarkMode ? '#ffffff' : '#333333'} />
            <Text style={styles.settingText}>Push Notifications</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#767577', true: '#FF6B9D' }}
            thumbColor={notifications ? '#ffffff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Icon name="alarm" size={20} color={isDarkMode ? '#ffffff' : '#333333'} />
            <Text style={styles.settingText}>Routine Reminders</Text>
          </View>
          <Switch
            value={reminders}
            onValueChange={setReminders}
            trackColor={{ false: '#767577', true: '#FF6B9D' }}
            thumbColor={reminders ? '#ffffff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Icon name="sync" size={20} color={isDarkMode ? '#ffffff' : '#333333'} />
            <Text style={styles.settingText}>Sync Data</Text>
          </View>
          <Switch
            value={dataSync}
            onValueChange={setDataSync}
            trackColor={{ false: '#767577', true: '#FF6B9D' }}
            thumbColor={dataSync ? '#ffffff' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>More</Text>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => handleMenuPress(item.id)}
          >
            <View style={styles.menuItemLeft}>
              <Icon name={item.icon} size={20} color={isDarkMode ? '#ffffff' : '#333333'} />
              <Text style={styles.menuItemText}>{item.title}</Text>
            </View>
            {item.hasArrow && (
              <Icon name="chevron-right" size={20} color={isDarkMode ? '#cccccc' : '#666666'} />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.signOutSection}>
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Icon name="logout" size={20} color="#FF5722" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>SkincareAI v1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const createStyles = (isDarkMode: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#121212' : '#f8f9fa',
    },
    profileHeader: {
      alignItems: 'center',
      padding: 20,
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
    },
    avatarContainer: {
      marginBottom: 16,
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: isDarkMode ? '#2e2e2e' : '#f0f0f0',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 3,
      borderColor: '#FF6B9D',
    },
    userName: {
      fontSize: 22,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 4,
    },
    userEmail: {
      fontSize: 14,
      color: isDarkMode ? '#cccccc' : '#666666',
      marginBottom: 16,
    },
    editButton: {
      backgroundColor: isDarkMode ? '#2e2e2e' : '#f0f0f0',
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#FF6B9D',
    },
    editButtonText: {
      color: '#FF6B9D',
      fontSize: 14,
      fontWeight: '500',
    },
    statsContainer: {
      margin: 20,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 16,
    },
    statsGrid: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    statCard: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      flex: 1,
      marginHorizontal: 4,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    statValue: {
      fontSize: 20,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginTop: 8,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: isDarkMode ? '#cccccc' : '#666666',
      textAlign: 'center',
    },
    settingsSection: {
      margin: 20,
      marginTop: 0,
    },
    settingItem: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    settingInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    settingText: {
      fontSize: 16,
      color: isDarkMode ? '#ffffff' : '#333333',
      marginLeft: 12,
    },
    menuSection: {
      margin: 20,
      marginTop: 0,
    },
    menuItem: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    menuItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    menuItemText: {
      fontSize: 16,
      color: isDarkMode ? '#ffffff' : '#333333',
      marginLeft: 12,
    },
    signOutSection: {
      margin: 20,
      marginTop: 0,
    },
    signOutButton: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 16,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#FF5722',
    },
    signOutText: {
      fontSize: 16,
      color: '#FF5722',
      fontWeight: '500',
      marginLeft: 8,
    },
    footer: {
      alignItems: 'center',
      padding: 20,
    },
    footerText: {
      fontSize: 12,
      color: isDarkMode ? '#666666' : '#999999',
    },
  });

export default ProfileScreen;