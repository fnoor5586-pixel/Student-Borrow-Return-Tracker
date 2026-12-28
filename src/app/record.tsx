
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { getRecords } from '../storage/storage';

export default function RecordsScreen() {
  const router = useRouter();

  const [records, setRecords] = useState<any[]>([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const loadRecords = async () => {
    try {
      setLoading(true);
      const data = await getRecords();
      setRecords(data);
    } catch (error) {
      Alert.alert('Error', 'Unable to load records');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRecords();
    }, [])
  );

  const filteredRecords = records.filter(item => {
    if (filter === 'All') return true;
    return item.type === filter;
  });

  const renderRecord = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: '/details',
          params: { id: item.id },
        })
      }
    >
      <View style={styles.cardTop}>
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.itemName}</Text>
          <Text style={styles.person}>With: {item.personName}</Text>
        </View>

        <View style={[
          styles.badge,
          item.type === 'Borrowed' ? styles.borrowedBadge : styles.lentBadge,
        ]}>
          <Text style={styles.badgeText}>{item.type}</Text>
        </View>
      </View>

      <View style={styles.cardBottom}>
        <Text style={styles.date}>📅 {item.returnDate}</Text>
        <Text style={[
          styles.status,
          item.returned ? styles.returned : styles.pending,
        ]}>
          {item.returned ? '✓ Returned' : '● Pending'}
        </Text>
      </View>

      <Text style={styles.details}>View Details  →</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Records</Text>
      <Text style={styles.subtitle}>
        Manage all your borrowed and lent items.
      </Text>

      <View style={styles.filterContainer}>
        {['All', 'Borrowed', 'Lent'].map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterButton,
              filter === item && styles.activeFilter,
            ]}
            onPress={() => setFilter(item)}
          >
            <Text style={[
              styles.filterText,
              filter === item && styles.activeFilterText,
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.count}>
        {filteredRecords.length} Records Found
      </Text>

      {loading ? (
        <Text style={styles.message}>Loading records...</Text>
      ) : (
        <FlatList
          data={filteredRecords}
          renderItem={renderRecord}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📂</Text>
              <Text style={styles.emptyTitle}>No Records Yet</Text>
              <Text style={styles.message}>
                Your saved items will appear here.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 7,
    marginBottom: 22,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    padding: 5,
    borderRadius: 12,
    marginBottom: 20,
  },
  filterButton: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderRadius: 9,
  },
  activeFilter: {
    backgroundColor: '#2563EB',
  },
  filterText: {
    color: '#475569',
    fontWeight: '600',
    fontSize: 13,
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  count: {
    color: '#64748B',
    fontSize: 13,
    marginBottom: 13,
  },
  list: {
    paddingBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    gap: 10,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
  },
  person: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5,
  },
  badge: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
  },
  borrowedBadge: {
    backgroundColor: '#DBEAFE',
  },
  lentBadge: {
    backgroundColor: '#DCFCE7',
  },
  badgeText: {
    color: '#1E40AF',
    fontWeight: 'bold',
    fontSize: 11,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  date: {
    color: '#64748B',
    fontSize: 13,
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  returned: {
    color: '#16A34A',
  },
  pending: {
    color: '#D97706',
  },
  details: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 15,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 65,
  },
  emptyIcon: {
    fontSize: 45,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 12,
  },
  message: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
  },
});
