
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
  paid: number;
};

export default function Home() {
  const [tab, setTab] = useState('Admin');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [monthly, setMonthly] = useState('1000');

  const money = (n: number) =>
    '₹' + n.toLocaleString('en-IN');

  const pending = (c: Customer) =>
    Math.max(0, 11 - c.paid) * c.monthly;

  function addCustomer() {
    if (!name.trim()) return;

    setCustomers([
      ...customers,
      {
        id: 'LGC' + String(customers.length + 1).padStart(3, '0'),
        name: name.trim(),
        phone,
        monthly: Number(monthly) || 1000,
        paid: 0
      }
    ]);

    setName('');
    setPhone('');
  }

  function collect(id: string) {
    setCustomers(old =>
      old.map(c =>
        c.id === id
          ? { ...c, paid: Math.min(11, c.paid + 1) }
          : c
      )
    );
  }

  const totalPending = customers.reduce(
    (sum, c) => sum + pending(c), 0
  );

  return (
    <SafeAreaView style={s.screen}>
      <ScrollView contentContainerStyle={s.container}>

        <Text style={s.brand}>LUCKY GOLD</Text>
        <Text style={s.subtitle}>CHIT MANAGEMENT</Text>

        <View style={s.tabs}>
          {['Admin', 'Customer'].map(t => (
            <TouchableOpacity
              key={t}
              style={[s.tab, tab === t && s.active]}
              onPress={() => setTab(t)}
            >
              <Text style={s.tabText}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'Admin' ? (
          <>
            <Text style={s.heading}>Admin Dashboard</Text>

            <View style={s.card}>
              <Text style={s.muted}>Total Customers</Text>
              <Text style={s.number}>{customers.length}</Text>
              <Text style={s.muted}>Total Pending Amount</Text>
              <Text style={s.amount}>{money(totalPending)}</Text>
            </View>

            <View style={s.card}>
              <Text style={s.section}>ADD NEW CUSTOMER</Text>

              <TextInput
                style={s.input}
                placeholder="Customer Name"
                placeholderTextColor="#999"
                value={name}
                onChangeText={setName}
              />

              <TextInput
                style={s.input}
                placeholder="Mobile Number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />

              <TextInput
                style={s.input}
                placeholder="Monthly Amount (500 / 1000)"
                placeholderTextColor="#999"
                keyboardType="numeric"
                value={monthly}
                onChangeText={setMonthly}
              />

              <TouchableOpacity style={s.button} onPress={addCustomer}>
                <Text style={s.buttonText}>+ ADD CUSTOMER</Text>
              </TouchableOpacity>
            </View>

            <Text style={s.section}>CUSTOMER PENDING LIST</Text>

            {customers.map(c => (
              <View style={s.card} key={c.id}>
                <Text style={s.customer}>{c.name}</Text>
                <Text style={s.muted}>{c.id} · {c.phone}</Text>
                <Text style={s.muted}>
                  Monthly: {money(c.monthly)}
                </Text>
                <Text style={s.muted}>
                  Paid: {c.paid} / 11
                </Text>
                <Text style={s.amount}>
                  Pending: {money(pending(c))}
                </Text>

                <TouchableOpacity
                  style={s.button}
                  onPress={() => collect(c.id)}
                >
                  <Text style={s.buttonText}>
                    RECORD ONE PAYMENT
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        ) : (
          <>
            <Text style={s.heading}>Customer Portal</Text>
            <View style={s.card}>
              <Text style={s.section}>CUSTOMER LOGIN</Text>
              <Text style={s.muted}>
                Customer login and individual passbook
                will be connected in the next development stage.
              </Text>
              <Text style={s.amount}>
                Lucky Gold Finance
              </Text>
            </View>
          </>
        )}

        <Text style={s.footer}>
          LUCKY GOLD FINANCE · GOLD CHIT
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#101010' },
  container: { padding: 20, paddingBottom: 50 },
  brand: { fontSize: 30, fontWeight: '900', color: '#fff' },
  subtitle: { color: GOLD, letterSpacing: 4, marginBottom: 25 },
  tabs: { flexDirection: 'row', marginBottom: 25 },
  tab: { flex: 1, padding: 14, alignItems: 'center', backgroundColor: '#252525', borderRadius: 8, marginRight: 5 },
  active: { backgroundColor: GOLD },
  tabText: { color: '#fff', fontWeight: 'bold' },
  heading: { color: '#fff', fontSize: 23, fontWeight: 'bold', marginBottom: 15 },
  card: { backgroundColor: '#202020', borderWidth: 1, borderColor: '#57482B', borderRadius: 14, padding: 17, marginBottom: 15 },
  muted: { color: '#aaa', marginBottom: 9 },
  number: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginBottom: 15 },
  amount: { color: GOLD, fontSize: 21, fontWeight: 'bold', marginVertical: 10 },
  section: { color: GOLD, fontSize: 17, fontWeight: 'bold', marginBottom: 14 },
  input: { backgroundColor: '#101010', color: '#fff', padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#51462D' },
  button: { backgroundColor: GOLD, padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#151515', fontWeight: '900' },
  customer: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  footer: { color: '#777', textAlign: 'center', marginTop: 25 }
});
