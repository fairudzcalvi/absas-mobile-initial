// app/index.tsx
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useData } from '../contexts/DataContext';

export default function LoginScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'student' | 'teacher'>('teacher');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useData();

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    try {
      const success = await login(username, password, activeTab);
      if (success) {
        // Route based on user type
        if (activeTab === 'teacher') {
          router.replace('/(teacher)/students');
        } else {
          router.replace('/(tabs)');
        }
      } else {
        setError('Invalid username or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.loginCard}>
        <View style={styles.logoContainer}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.systemTitle}>A.B. Simpson Alliance School</Text>
          <Text style={styles.systemSubtitle}>
            School Information Management System
          </Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'student' && styles.tabActive]}
            onPress={() => {
              setActiveTab('student');
              setError('');
              setUsername('');
              setPassword('');
            }}
          >
            <Text style={[styles.tabText, activeTab === 'student' && styles.tabTextActive]}>
              Student
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'teacher' && styles.tabActive]}
            onPress={() => {
              setActiveTab('teacher');
              setError('');
              setUsername('');
              setPassword('');
            }}
          >
            <Text style={[styles.tabText, activeTab === 'teacher' && styles.tabTextActive]}>
              Teacher
            </Text>
          </TouchableOpacity>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={styles.formGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter email"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!loading}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={!loading}
          />
        </View>

        <TouchableOpacity
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.loginButtonText}>Login</Text>
          )}
        </TouchableOpacity>

        <View style={styles.credentialsBox}>
          <Text style={styles.credentialsTitle}>Demo Credentials:</Text>
          {activeTab === 'teacher' ? (
            <Text style={styles.credentialsText}>
              Teacher: kkk@gmail.com / kkk
            </Text>
          ) : (
            <Text style={styles.credentialsText}>
              Student: kkk@gmail.com / kkk
            </Text>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8b0000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loginCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logoImage: {
    width: 120,
    height: 120,
    marginBottom: 15,
  },
  systemTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8b0000',
    textAlign: 'center',
    marginBottom: 5,
  },
  systemSubtitle: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#8b0000',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  tabActive: {
    backgroundColor: '#8b0000',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8b0000',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  errorText: {
    color: '#dc3545',
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 14,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    color: '#8b0000',
    fontWeight: '600',
    marginBottom: 8,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fff',
  },
  loginButton: {
    backgroundColor: '#8b0000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  credentialsBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f6f6f6',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ffd400',
  },
  credentialsTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#8b0000',
    marginBottom: 8,
  },
  credentialsText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
});