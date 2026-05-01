'use client';

const RECORDS_KEY = 'coffee_records';
const SETTINGS_KEY = 'coffee_settings';

export function getRecords() {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(RECORDS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveRecord(record) {
  const records = getRecords();
  records.unshift(record);
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

export function deleteRecord(id) {
  const records = getRecords().filter(r => r.id !== id);
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

export function getSettings() {
  if (typeof window === 'undefined') return { dailyLimit: 500 };
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{"dailyLimit":500}');
  } catch {
    return { dailyLimit: 500 };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function getTodayRecords() {
  const today = new Date().toISOString().slice(0, 10);
  return getRecords().filter(r => r.date === today);
}

export function getTodayTotal() {
  return getTodayRecords().reduce((sum, r) => sum + r.totalCoffeeAmount, 0);
}

export function getTodayCups() {
  return getTodayRecords().reduce(
    (sum, r) => sum + r.items.filter(i => i.isCoffee).reduce((s, i) => s + i.qty, 0),
    0
  );
}

export function getAllTimeTotal() {
  return getRecords().reduce((sum, r) => sum + r.totalCoffeeAmount, 0);
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
