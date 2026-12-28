
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'BORROWBUDDY_RECORDS';

export const saveRecord = async (record: any) => {
  try {
    const records = await getRecords();
    const updatedRecords = [...records, record];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecords)
    );

    return updatedRecords;
  } catch (error) {
    console.log('Save Error:', error);
    throw error;
  }
};

export const getRecords = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Get Error:', error);
    throw error;
  }
};

export const deleteRecord = async (id: string) => {
  try {
    const records = await getRecords();

    const updatedRecords = records.filter(
      (item: any) => String(item.id) !== String(id)
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecords)
    );

    return updatedRecords;
  } catch (error) {
    console.log('Delete Error:', error);
    throw error;
  }
};

export const updateRecord = async (
  id: string,
  updatedData: any
) => {
  try {
    const records = await getRecords();

    const updatedRecords = records.map((item: any) =>
      String(item.id) === String(id)
        ? { ...item, ...updatedData }
        : item
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecords)
    );

    return updatedRecords;
  } catch (error) {
    console.log('Update Error:', error);
    throw error;
  }
};
