import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import LottieView from 'lottie-react-native';
import InputField from '../components/InputField';
import PredictButton from '../components/PredictButton';

const LoginScreen = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setError('');
    // Frontend-only demo: assume login success
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
  <KeyboardAvoidingView
    className="flex-1 bg-aquadark px-5 pt-16 pb-8"
    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
  >
    <View className="mb-6 items-center justify-center">
    <LottieView
        source={require('../assets/public/AI.json')}
        autoPlay
        loop
        style={{ width: 160, height: 160 }}
      />
    <Text className="mt-4 text-center text-sm font-medium text-sky-100 px-2">
      AI and Machine learning driven system for water physicochemical analysis along with disease prediction
    </Text>
    </View>

      <View className="rounded-2xl border border-blue-900/80 bg-aquadark/80 p-5 shadow-xl shadow-sky-500/30">
        <Text className="text-base font-semibold text-sky-100">Sign in to continue</Text>
        <Text className="mt-1 text-[13px] text-sky-200/80">
          Monitor key parameters and analyze samples with image-based insights.
        </Text>

        <View className="h-5" />

        <InputField
          label="Email"
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <View className="h-3.5" />

        <InputField
          label="Password"
          placeholder="Enter password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {error ? (
          <Text className="mt-2 text-[12px] text-red-400">{error}</Text>
        ) : null}

        <View className="h-5" />

        <PredictButton title="Continue" onPress={handleLogin} />

        <TouchableOpacity className="mt-3.5" activeOpacity={0.7}>
          <Text className="text-[12px] text-sky-300">
            Need access? Contact your lab admin.
          </Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 justify-end">
        <Text className="text-[11px] text-slate-500">
          Optimized for turbidity, pH, nitrates & pathogen risk indicators.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};
export default LoginScreen;
