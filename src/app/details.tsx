
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  deleteRecord,
  getRecords,
  updateRecord,
} from '../storage/storage';

export default function DetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [record, setRecord] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadRecord();
  }, [id]);

  const loadRecord = async () => {
    try {
      setLoading(true);

      const records = await getRecords();

      const selected = records.find(
        (item: any) => String(item.id) === String(id)
      );

      setRecord(selected || null);
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Unable to load record');
    } finally {
      setLoading(false);
    }
  };

  const handleReturned = async () => {
    try {
      await updateRecord(String(id), { returned: true });

      setRecord((previous: any) => ({
        ...previous,
        returned: true,
      }));

      if (Platform.OS === 'web') {
        window.alert('Item marked as returned!');
      } else {
        Alert.alert('Success', 'Item marked as returned!');
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to update record');
    }
  };

  const performDelete = async () => {
    if (deleting) return;

    try {
      setDeleting(true);

      await deleteRecord(String(id));

      if (Platform.OS === 'web') {
        window.alert('Record deleted successfully!');
      } else {
        Alert.alert('Deleted', 'Record deleted successfully!');
      }

      router.replace('/record' as any);
    } catch (error) {
      console.log('Delete Error:', error);

      if (Platform.OS === 'web') {
        window.alert('Unable to delete record. Please try again.');
      } else {
        Alert.alert('Error', 'Unable to delete record');
      }
    } finally {
      setDeleting(false);
    }
  };

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Are you sure you want to delete this record?'
      );

      if (confirmed) {
        performDelete();
      }

      return;
    }

    Alert.alert(
      'Delete Record',
      'Are you sure you want to delete this record?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: performDelete,
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (!record) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Record not found!</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = record.returnDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  const isOverdue =
    !record.returned &&
    !isNaN(date.getTime()) &&
    date < today;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={true}
    >
      <Text style={styles.heading}>Record Details</Text>

      <Text style={styles.subtitle}>
        Complete information about your item.
      </Text>

      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>📦</Text>
        </View>

        <Text style={styles.itemName}>{record.itemName}</Text>

        <View
          style={[
            styles.badge,
            record.type === 'Borrowed'
              ? styles.borrowed
              : styles.lent,
          ]}
        >
          <Text style={styles.badgeText}>{record.type}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Person Name</Text>
          <Text style={styles.value}>{record.personName}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Return Date</Text>
          <Text style={styles.value}>{record.returnDate}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Status</Text>

          <Text
            style={[
              styles.value,
              {
                color: record.returned ? '#16A34A' : '#D97706',
              },
            ]}
          >
            {record.returned ? 'Returned' : 'Pending'}
          </Text>
        </View>

        {isOverdue && (
          <View style={styles.overdueBox}>
            <Text style={styles.overdueText}>
              ⚠ This item is overdue!
            </Text>
          </View>
        )}
      </View>

      {!record.returned && (
        <TouchableOpacity
          style={styles.returnButton}
          onPress={handleReturned}
        >
          <Text style={styles.buttonText}>
            ✓ Mark as Returned
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[
          styles.deleteButton,
          deleting && styles.disabledButton,
        ]}
        onPress={handleDelete}
        disabled={deleting}
      >
        <Text style={styles.buttonText}>
          {deleting ? 'Deleting...' : 'Delete Record'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  content: {
    padding: 22,
    paddingBottom: 45,
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F7FC',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    color: '#64748B',
    marginTop: 7,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 23,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    marginBottom: 25,
  },
  iconCircle: {
    backgroundColor: '#EFF6FF',
    height: 75,
    width: 75,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  icon: {
    fontSize: 35,
  },
  itemName: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9,
  },
  borrowed: {
    backgroundColor: '#DBEAFE',
  },
  lent: {
    backgroundColor: '#DCFCE7',
  },
  badgeText: {
    fontWeight: 'bold',
    color: '#1E40AF',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    width: '100%',
    marginVertical: 22,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
    gap: 10,
  },
  label: {
    color: '#64748B',
    fontSize: 14,
  },
  value: {
    color: '#172554',
    fontSize: 14,
    fontWeight: 'bold',
  },
  overdueBox: {
    backgroundColor: '#FEF2F2',
    padding: 12,
    borderRadius: 10,
    width: '100%',
    marginTop: 5,
  },
  overdueText: {
    color: '#DC2626',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  returnButton: {
    backgroundColor: '#16A34A',
    padding: 17,
    borderRadius: 12,
    marginBottom: 13,
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    padding: 17,
    borderRadius: 12,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  notFound: {
    fontSize: 18,
    color: '#172554',
    marginBottom: 15,
  },
  backText: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
});
