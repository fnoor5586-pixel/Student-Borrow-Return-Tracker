
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { saveRecord } from '../storage/storage';

export default function AddRecordScreen() {
  const router = useRouter();

  const [itemName, setItemName] = useState('');
  const [personName, setPersonName] = useState('');
  const [type, setType] = useState('Borrowed');
  const [returnDate, setReturnDate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!itemName.trim() || !personName.trim() || !returnDate.trim()) {
      Alert.alert('Missing Information', 'Please fill all fields.');
      return;
    }

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(returnDate.trim())) {
      Alert.alert('Invalid Date', 'Use YYYY-MM-DD format.');
      return;
    }

    const [year, month, day] = returnDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      Alert.alert('Invalid Date', 'Please enter a valid calendar date.');
      return;
    }

    setLoading(true);

    try {
      const newRecord = {
        id: Date.now().toString(),
        itemName: itemName.trim(),
        personName: personName.trim(),
        type,
        returnDate: returnDate.trim(),
        returned: false,
      };

      await saveRecord(newRecord);

      Alert.alert('Success', 'Your record has been saved!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Unable to save record.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.icon}>📝</Text>
          <Text style={styles.heading}>New Record</Text>
          <Text style={styles.subtitle}>
            Enter the details of your borrowed or lent item.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Item Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Calculator"
            placeholderTextColor="#94A3B8"
            value={itemName}
            onChangeText={setItemName}
          />

          <Text style={styles.label}>Person Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Ali"
            placeholderTextColor="#94A3B8"
            value={personName}
            onChangeText={setPersonName}
          />

          <Text style={styles.label}>Record Type</Text>

          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'Borrowed' && styles.activeBorrowed,
              ]}
              onPress={() => setType('Borrowed')}
            >
              <Text style={styles.typeIcon}>📥</Text>
              <Text style={[
                styles.typeText,
                type === 'Borrowed' && styles.activeText,
              ]}>
                Borrowed
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'Lent' && styles.activeLent,
              ]}
              onPress={() => setType('Lent')}
            >
              <Text style={styles.typeIcon}>📤</Text>
              <Text style={[
                styles.typeText,
                type === 'Lent' && styles.activeText,
              ]}>
                Lent
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Return Date</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#94A3B8"
            value={returnDate}
            onChangeText={setReturnDate}
          />

          <Text style={styles.hint}>
            Example: 2027-01-15
          </Text>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveText}>
              {loading ? 'Saving...' : 'Save Record  →'}
            </Text>
          </TouchableOpacity>
        </View>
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
    maxWidth: 650,
    alignSelf: 'center',
    padding: 22,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
    marginTop: 15,
  },
  icon: {
    fontSize: 40,
    marginBottom: 12,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 9,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    padding: 15,
    fontSize: 15,
    marginBottom: 20,
    color: '#172554',
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },
  typeButton: {
    flex: 1,
    padding: 15,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  activeBorrowed: {
    backgroundColor: '#EFF6FF',
    borderColor: '#2563EB',
  },
  activeLent: {
    backgroundColor: '#F0FDF4',
    borderColor: '#16A34A',
  },
  typeIcon: {
    fontSize: 23,
    marginBottom: 6,
  },
  typeText: {
    color: '#64748B',
    fontWeight: '600',
  },
  activeText: {
    color: '#172554',
    fontWeight: 'bold',
  },
  hint: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: -13,
    marginBottom: 22,
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
