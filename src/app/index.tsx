
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { getRecords } from '../storage/storage';

export default function HomeScreen() {
  const router = useRouter();
  const [records, setRecords] = useState<any[]>([]);

  const loadRecords = async () => {
    try {
      const data = await getRecords();
      setRecords(data);
    } catch (error) {
      Alert.alert('Error', 'Unable to load dashboard data');
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRecords();
    }, [])
  );

  const borrowed = records.filter(
    item => item.type === 'Borrowed'
  ).length;

  const lent = records.filter(
    item => item.type === 'Lent'
  ).length;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdue = records.filter(item => {
    const parts = item.returnDate.split('-');
    if (parts.length !== 3) return false;

    const [year, month, day] = parts.map(Number);
    const date = new Date(year, month - 1, day);

    return !item.returned && date < today;
  }).length;

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>

        {/* Welcome Section */}
        <View style={styles.welcome}>
          <Text style={styles.tag}>STUDENT ORGANIZER</Text>
          <Text style={styles.title}>BorrowBuddy 👋</Text>
          <Text style={styles.subtitle}>
            Keep track of everything you borrow and lend.
          </Text>
        </View>

        {/* Dashboard Heading */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Overview</Text>
          <Text style={styles.total}>
            {records.length} Total Records
          </Text>
        </View>

        {/* Statistics */}
        <View style={styles.statsContainer}>

          <View style={[styles.statCard, styles.blueCard]}>
            <Text style={styles.statIcon}>📥</Text>
            <Text style={styles.number}>{borrowed}</Text>
            <Text style={styles.statLabel}>Borrowed</Text>
          </View>

          <View style={[styles.statCard, styles.greenCard]}>
            <Text style={styles.statIcon}>📤</Text>
            <Text style={styles.number}>{lent}</Text>
            <Text style={styles.statLabel}>Lent</Text>
          </View>

          <View style={[styles.statCard, styles.redCard]}>
            <Text style={styles.statIcon}>⏰</Text>
            <Text style={styles.number}>{overdue}</Text>
            <Text style={styles.statLabel}>Overdue</Text>
          </View>

        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/add-record')}
        >
          <Text style={styles.buttonIcon}>＋</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonTitle}>Add New Record</Text>
            <Text style={styles.buttonSubtitle}>
              Track a borrowed or lent item
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/record')}
        >
          <Text style={styles.secondaryIcon}>📋</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.secondaryTitle}>View My Records</Text>
            <Text style={styles.secondarySubtitle}>
              Manage all your saved items
            </Text>
          </View>
          <Text style={styles.secondaryArrow}>›</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footer}>
          BorrowBuddy • Smart Borrowing Management
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  container: {
    width: '100%',
    maxWidth: 1050,
    alignSelf: 'center',
    padding: 24,
    paddingTop: 35,
  },
  welcome: {
    backgroundColor: '#172554',
    padding: 28,
    borderRadius: 20,
    marginBottom: 30,
  },
  tag: {
    color: '#93C5FD',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 14,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 23,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 16,
  },
  total: {
    fontSize: 13,
    color: '#64748B',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    minWidth: 130,
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
  },
  blueCard: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  greenCard: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  redCard: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  statIcon: {
    fontSize: 23,
    marginBottom: 12,
  },
  number: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#172554',
  },
  statLabel: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    padding: 19,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  buttonIcon: {
    fontSize: 30,
    color: '#FFFFFF',
    marginRight: 16,
  },
  buttonContent: {
    flex: 1,
  },
  buttonTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonSubtitle: {
    color: '#DBEAFE',
    fontSize: 12,
    marginTop: 5,
  },
  arrow: {
    color: '#FFFFFF',
    fontSize: 28,
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    padding: 19,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  secondaryIcon: {
    fontSize: 25,
    marginRight: 16,
  },
  secondaryTitle: {
    color: '#172554',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondarySubtitle: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5,
  },
  secondaryArrow: {
    color: '#2563EB',
    fontSize: 28,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 35,
    marginBottom: 20,
  },
});
