import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HomeScreen = () => {
  const isDarkMode = useColorScheme() === 'dark';
  
  const routineSteps = [
    { id: 1, name: 'Gentle Cleanser', time: 'Morning & Night', completed: true },
    { id: 2, name: 'Vitamin C Serum', time: 'Morning', completed: true },
    { id: 3, name: 'Moisturizer', time: 'Morning & Night', completed: false },
    { id: 4, name: 'Sunscreen SPF 30+', time: 'Morning', completed: false },
    { id: 5, name: 'Retinol Serum', time: 'Night (3x/week)', completed: true },
  ];

  const styles = createStyles(isDarkMode);

  const toggleStep = (stepId: number) => {
    console.log(`Toggling step ${stepId}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Good morning! ☀️</Text>
        <Text style={styles.subtitle}>Let's maintain that healthy glow</Text>
      </View>

      <View style={styles.progressSection}>
        <Text style={styles.sectionTitle}>Today's Progress</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
        <Text style={styles.progressText}>3 of 5 steps completed</Text>
      </View>

      <View style={styles.routineSection}>
        <Text style={styles.sectionTitle}>Your Routine</Text>
        {routineSteps.map((step) => (
          <TouchableOpacity
            key={step.id}
            style={styles.stepCard}
            onPress={() => toggleStep(step.id)}
          >
            <View style={styles.stepContent}>
              <View style={styles.stepInfo}>
                <Text style={styles.stepName}>{step.name}</Text>
                <Text style={styles.stepTime}>{step.time}</Text>
              </View>
              <View style={styles.checkboxContainer}>
                <Icon
                  name={step.completed ? 'check-circle' : 'radio-button-unchecked'}
                  size={24}
                  color={step.completed ? '#4CAF50' : styles.checkboxIcon.color}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.tipsSection}>
        <Text style={styles.sectionTitle}>Daily Tip</Text>
        <View style={styles.tipCard}>
          <Icon name="lightbulb-outline" size={24} color="#FF6B9D" />
          <Text style={styles.tipText}>
            Apply sunscreen even when staying indoors! UV rays can penetrate through windows.
          </Text>
        </View>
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
    header: {
      padding: 20,
      paddingTop: 10,
    },
    welcomeText: {
      fontSize: 28,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 5,
    },
    subtitle: {
      fontSize: 16,
      color: isDarkMode ? '#cccccc' : '#666666',
    },
    progressSection: {
      margin: 20,
      padding: 20,
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 15,
    },
    progressBar: {
      height: 8,
      backgroundColor: isDarkMode ? '#333333' : '#e0e0e0',
      borderRadius: 4,
      overflow: 'hidden',
      marginBottom: 10,
    },
    progressFill: {
      height: '100%',
      backgroundColor: '#4CAF50',
    },
    progressText: {
      fontSize: 14,
      color: isDarkMode ? '#cccccc' : '#666666',
      textAlign: 'center',
    },
    routineSection: {
      margin: 20,
      marginTop: 0,
    },
    stepCard: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    stepContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    stepInfo: {
      flex: 1,
    },
    stepName: {
      fontSize: 16,
      fontWeight: '500',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 4,
    },
    stepTime: {
      fontSize: 14,
      color: isDarkMode ? '#cccccc' : '#666666',
    },
    checkboxContainer: {
      marginLeft: 12,
    },
    checkboxIcon: {
      color: isDarkMode ? '#666666' : '#cccccc',
    },
    tipsSection: {
      margin: 20,
      marginTop: 0,
      marginBottom: 40,
    },
    tipCard: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 20,
      flexDirection: 'row',
      alignItems: 'flex-start',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    tipText: {
      flex: 1,
      marginLeft: 12,
      fontSize: 15,
      lineHeight: 22,
      color: isDarkMode ? '#ffffff' : '#333333',
    },
  });

export default HomeScreen;