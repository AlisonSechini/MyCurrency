import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation, route }) {
  
  const user = route.params?.user || {
    firstName: 'Emily',
    lastName: 'Smith',
    email: 'emilys',
    image: 'https://dummyjson.com/icon/emilys/128',
  };

  const handleLogout = () => {
    
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meu Perfil</Text>
      </View>

      <View style={styles.content}>
        
        <View style={styles.avatarContainer}>
          {user.image ? (
            <Image source={{ uri: user.image }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={50} color="#6F7F9F" />
            </View>
          )}
        </View>

        
        <View style={styles.infoSection}>
          <Text style={styles.nameText}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={styles.emailText}>{user.email}</Text>
        </View>

        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.6}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="settings-outline" size={20} color="#6F7F9F" />
              <Text style={styles.menuItemText}>Configurações</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#6F7F9F" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.6}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#6F7F9F" />
              <Text style={styles.menuItemText}>Segurança e Privacidade</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#6F7F9F" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.6}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="help-circle-outline" size={20} color="#6F7F9F" />
              <Text style={styles.menuItemText}>Central de Ajuda</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#6F7F9F" />
          </TouchableOpacity>
        </View>

        
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color="#FF4A4A" />
          <Text style={styles.logoutText}>Sair da Conta</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1521',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1E2431',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#4A8FD4',
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1E2431',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D3548',
  },
  infoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  nameText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  emailText: {
    color: '#6F7F9F',
    fontSize: 14,
    marginTop: 4,
  },
  menuSection: {
    width: '100%',
    backgroundColor: '#1E2431',
    borderRadius: 20,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#2D3548',
    marginBottom: 40,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    color: '#FFF',
    fontSize: 15,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    height: 56,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#FF4A4A',
    marginTop: 'auto',
    marginBottom: 20,
  },
  logoutText: {
    color: '#FF4A4A',
    fontSize: 16,
    fontWeight: '600',
  },
});
