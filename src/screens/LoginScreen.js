import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../services/api';
import Logo from '../../assets/logo.png';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('emilys'); 
  const [password, setPassword] = useState('emilyspass'); 
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    setLoading(true);
    try {
      const data = await api.login(username.trim(), password);
      
      navigation.replace('Main', { user: data });
    } catch (error) {
      Alert.alert('Erro', 'Usuário ou senha inválidos. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Image source={Logo} style={styles.logo} />
            <Text style={styles.textlogo}>
              <Text style={styles.textlogoWhite}>My</Text>
              <Text style={styles.textlogoBlue}>Currency</Text>
            </Text>
          </View>

          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Usuário"
              placeholderTextColor="#6F7F9F"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Senha"
                placeholderTextColor="#6F7F9F"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
                activeOpacity={0.6}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={22}
                  color="#6F7F9F"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Text style={styles.buttonText}>Entrar</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.linksContainer}>
            <TouchableOpacity style={styles.linkButton} activeOpacity={0.6}>
              <Text style={styles.textlink}>Esqueci a Senha</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkButton} activeOpacity={0.6}>
              <Text style={styles.textlink}>Criar Conta</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1521',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 40,
    gap: 32,
  },
  header: {
    alignItems: 'center',
    gap: 16,
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  textlogo: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  textlogoWhite: {
    color: '#FFF',
  },
  textlogoBlue: {
    color: '#4A8FD4',
  },
  form: {
    width: '100%',
    gap: 16,
  },
  input: {
    backgroundColor: '#1E2431',
    borderRadius: 14,
    padding: 16,
    color: '#FFF',
    fontSize: 16,
    height: 56,
    borderWidth: 1,
    borderColor: '#2D3548',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2431',
    borderRadius: 14,
    height: 56,
    borderWidth: 1,
    borderColor: '#2D3548',
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    color: '#FFF',
    fontSize: 16,
    height: '100%',
  },
  eyeIcon: {
    paddingHorizontal: 16,
    height: '100%',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#4A8FD4',
    borderRadius: 14,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    shadowColor: '#4A8FD4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  linksContainer: {
    alignItems: 'center',
    gap: 16,
    marginTop: 8,
  },
  linkButton: {
    padding: 8,
  },
  textlink: {
    color: '#4A8FD4',
    fontSize: 16,
    fontWeight: '500',
  },
});
