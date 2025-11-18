import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function DirectorHomeScreen() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/welcome');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, Diretor(a)</Text>
          <Text style={styles.userName}>{user?.nome}</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="exit-outline" size={24} color="#5B9AAE" />
        </TouchableOpacity>
      </View>

      <View style={styles.codeCard}>
        <Text style={styles.codeLabel}>Código da Escola</Text>
        <Text style={styles.code}>{user?.codigoEscola || 'N/A'}</Text>
        <Text style={styles.codeDescription}>
          Compartilhe este código com seus alunos
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="people" size={32} color="#5B9AAE" />
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Alunos</Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle" size={32} color="#4CAF50" />
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Treinamentos</Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="trophy" size={32} color="#FFB300" />
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Concluídos</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="qr-code" size={24} color="#5B9AAE" />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Ver QR Code</Text>
            <Text style={styles.actionDescription}>
              Exibir código QR da escola
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#CCC" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="person-add" size={24} color="#5B9AAE" />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Gerenciar Alunos</Text>
            <Text style={styles.actionDescription}>
              Visualizar lista de alunos
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#CCC" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="bar-chart" size={24} color="#5B9AAE" />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Relatórios</Text>
            <Text style={styles.actionDescription}>
              Ver progresso dos alunos
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#CCC" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  greeting: {
    fontSize: 16,
    color: '#666',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E5A5E',
    marginTop: 4,
  },
  logoutButton: {
    padding: 8,
  },
  codeCard: {
    backgroundColor: '#5B9AAE',
    margin: 20,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  codeLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
  },
  code: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 4,
    marginBottom: 8,
  },
  codeDescription: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E5A5E',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E5A5E',
    marginBottom: 16,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionContent: {
    flex: 1,
    marginLeft: 16,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E5A5E',
  },
  actionDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});