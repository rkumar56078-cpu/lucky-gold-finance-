import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet, SafeAreaView
} from 'react-native';

const GOLD = '#D8B45A';

type Customer = {
  id: string;
  name: string;
  phone: string;
  monthly: number;
  payments: (string | null)[];
};

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [monthly, setMonthly] = useState('1000');
  const [selected, setSelected] = useState<string | null>(null);

  const money = (n: number) =>
    '₹' + n.toLocaleString('en-IN');

  const paidCount = (c: Customer) =>
    c.payments.filter(Boolean).length;

  const pending = (c: Customer) =>
    (11 - paidCount(c)) * c.monthly;

  const totalPending = customers.reduce(
    (sum, c) => sum + pending(c), 0
  );

  const totalCollected = customers.reduce(
    (sum, c) => sum + paidCount(c) * c.monthly, 0
  );

  function addCustomer() {
    if (!name.trim() || !phone.trim()) return;

    const customer: Customer = {
      id: 'LGC' + String(customers.length + 1).padStart(3, '0'),
      name: name.trim(),
      phone: phone.trim(),
      monthly: Number(monthly),
      payments: Array(11).fill(null)
    };

    if (![500, 1000].includes(customer.monthly)) return;

    setCustomers(old => [...old, customer]);
    setName('');
    setPhone('');
    setMonthly('1000');
  }

  function recordPayment(id: string, month: number) {
    const date = new Date().toLocaleDateString('en-IN');

    setCustomers(old =>
      old.map(c => {
        if (c.id !== id || c.payments[month] !== null) return c;
        const payments = [...c.payments];
        payments[month] = date;
        return { ...c, payments };
      })
    );
  }

  const current = customers.find(c => c.id === selected);

  return (
    <SafeAreaView style={s.screen}>
      <ScrollView contentContainerStyle={s.page}>

        <Text style={s.brand}>LUCKY GOLD</Text>
        <Text style={s.subtitle}>FINANCE · CHIT MANAGEMENT</Text>

        <View style={s.header}>
          <Text style={s.heading}>Admin Dashboard</Text>
          <Text style={s.gold}>11 MONTH CHIT</Text>
        </View>

        <View style={s.stats}>
          <View style={s.statCard}>
            <Text style={s.muted}>Customers</Text>
            <Text style={s.big}>{customers.length}</Text>
          </View>
          <View style={s.statCard}>
            <Text style={s.muted}>Collected</Text>
            <Text style={s.big}>{money(totalCollected)}</Text>
          </View>
        </View>

        <View style={s.card}>
          <Text style={s.muted}>TOTAL PENDING AMOUNT</Text>
          <Text style={s.pending}>{money(totalPending)}</Text>
        </View>

        <View style={s.card}>
          <Text style={s.section}>+ ADD NEW CUSTOMER</Text>

          <TextInput
            style={s.input}
            placeholder="Customer name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={s.input}
            placeholder="Mobile number"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <Text style={s.muted}>Monthly Chit Amount</Text>

          <View style={s.row}>
            {[500, 1000].map(v => (
              <TouchableOpacity
                key={v}
                style={[
                  s.choice,
                  monthly === String(v) && s.active
                ]}
                onPress={() => setMonthly(String(v))}
              >
                <Text style={s.choiceText}>{money(v)}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={s.muted}>11 Months Total: {money(Number(monthly) * 11)}</Text>

          <TouchableOpacity style={s.button} onPress={addCustomer}>
            <Text style={s.buttonText}>ADD CUSTOMER</Text>
          </TouchableOpacity>
        </View>

        {current ? (
          <View>
            <TouchableOpacity onPress={() => setSelected(null)}>
              <Text style={s.gold}>← BACK TO CUSTOMER LIST</Text>
            </TouchableOpacity>

            <View style={s.card}>
              <Text style={s.heading}>{current.name}</Text>
              <Text style={s.muted}>ID: {current.id}</Text>
              <Text style={s.muted}>Phone: {current.phone}</Text>
              <Text style={s.muted}>Monthly: {money(current.monthly)}</Text>
              <Text style={s.gold}>
                Paid: {paidCount(current)} / 11
              </Text>
              <Text style={s.pending}>
                Pending: {money(pending(current))}
              </Text>
            </View>

            <Text style={s.section}>11 MONTH PAYMENT HISTORY</Text>

            {current.payments.map((date, i) => (
              <View style={s.month} key={i}>
                <View>
                  <Text style={s.monthTitle}>Month {i + 1}</Text>
                  <Text style={s.muted}>
                    {date ? 'Paid: ' + date : 'Not Paid'}
                  </Text>
                </View>

                {date ? (
                  <Text style={s.paid}>PAID ✓</Text>
                ) : (
                  <TouchableOpacity
                    style={s.smallButton}
                    onPress={() => recordPayment(current.id, i)}
                  >
                    <Text style={s.buttonText}>RECEIVED</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        ) : (
          <>
            <Text style={s.section}>CUSTOMER LIST</Text>

            {customers.length === 0 && (
              <Text style={s.muted}>
                No customers yet. Add your first customer.
              </Text>
            )}

            {customers.map(c => (
              <TouchableOpacity
                key={c.id}
                style={s.card}
                onPress={() => setSelected(c.id)}
              >
                <Text style={s.customer}>{c.name}</Text>
                <Text style={s.muted}>{c.id} · {c.phone}</Text>
                <Text style={s.muted}>
                  Paid: {paidCount(c)}/11
                </Text>
                <Text style={s.pending}>
                  Pending: {money(pending(c))}
                </Text>
                <Text style={s.gold}>VIEW PASSBOOK →</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        <Text style={s.footer}>LUCKY GOLD FINANCE</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#101010' },
  page: { padding: 18, paddingBottom: 50 },
  brand: { color: '#fff', fontSize: 30, fontWeight: '900', letterSpacing: 2 },
  subtitle: { color: GOLD, letterSpacing: 3, marginBottom: 25 },
  header: { marginBottom: 15 },
  heading: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  gold: { color: GOLD, fontWeight: 'bold', marginTop: 8 },
  section: { color: GOLD, fontSize: 17, fontWeight: 'bold', marginVertical: 14 },
  card: { backgroundColor: '#202020', borderColor: '#57482B', borderWidth: 1, borderRadius: 13, padding: 16, marginBottom: 14 },
  stats: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, backgroundColor: '#202020', padding: 15, borderRadius: 12, marginBottom: 12 },
  muted: { color: '#aaa', marginVertical: 5 },
  big: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  pending: { color: GOLD, fontSize: 20, fontWeight: 'bold', marginVertical: 8 },
  input: { backgroundColor: '#101010', borderColor: '#51462D', borderWidth: 1, borderRadius: 8, padding: 13, color: '#fff', marginVertical: 7 },
  row: { flexDirection: 'row', gap: 10, marginVertical: 10 },
  choice: { flex: 1, padding: 13, borderRadius: 8, borderWidth: 1, borderColor: GOLD, alignItems: 'center' },
  active: { backgroundColor: GOLD },
  choiceText: { color: '#fff', fontWeight: 'bold' },
  button: { backgroundColor: GOLD, padding: 14, borderRadius: 9, alignItems: 'center', marginTop: 12 },
  smallButton: { backgroundColor: GOLD, padding: 9, borderRadius: 7 },
  buttonText: { color: '#151515', fontWeight: '900' },
  customer: { color: '#fff', fontSize: 19, fontWeight: 'bold' },
  month: { backgroundColor: '#202020', borderRadius: 10, padding: 13, marginBottom: 9, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  monthTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  paid: { color: '#66D99A', fontWeight: 'bold' },
  footer: { color: '#888', textAlign: 'center', marginTop: 25 }
});
