import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, Animated } from 'react-native';
import LottieView from 'lottie-react-native';
import InputField from '../components/InputField';
import PredictButton from '../components/PredictButton';
import { supabase } from '../utils/supabaseClient';

const LoginScreen = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [canResend, setCanResend] = useState(false);
  const [resending, setResending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const modeAnim = useRef(new Animated.Value(0)).current; // 0 = login, 1 = register

  const handleLogin = async () => {
    setError('');
    setNotice('');
    setCanResend(false);

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError('Please enter both email and password.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password: trimmedPassword,
      });

      console.log('Supabase signIn data: (implicit, no data field)');
      console.log('Supabase signIn error:', signInError);

      if (signInError) {
        const msg = (signInError.message || '').toLowerCase();

        if (msg.includes('invalid login credentials')) {
          setError('Invalid email or password.');
        } else if (msg.includes('email not confirmed') || msg.includes('confirm your email')) {
          setError('Your email is not verified yet. You can resend the confirmation email below.');
          setCanResend(true);
        } else {
          setError(signInError.message || 'Unable to sign in. Please try again.');
        }
        return;
      }

      setError('');
      setCanResend(false);
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } catch (e) {
      console.error('Unexpected signIn error', e);
      setError('Unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setError('');
    setNotice('');
    setCanResend(false);

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword || !confirmPassword.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (trimmedPassword !== confirmPassword.trim()) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: trimmedEmail,
        password: trimmedPassword,
      });

      console.log('Supabase signUp data:', data);
      console.log('Supabase signUp error:', signUpError);

      if (signUpError) {
        const msg = (signUpError.message || '').toLowerCase();

        if (msg.includes('user already registered') || msg.includes('already registered')) {
          setError('An account with this email already exists. Try signing in instead.');
        } else {
          setError(signUpError.message || 'Unable to register. Please try again.');
        }
        return;
      }

      // Depending on your Supabase settings, a confirmation email may be required.
      if (!data.session) {
        setNotice('Email sent. Please check your inbox to verify your account.');
        setCanResend(true);
        return;
      }

      setError('');
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } catch (e) {
      console.error('Unexpected signUp error', e);
      setError('Unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setError('');
    setNotice('');
    setCanResend(false);
    setPassword('');
    setConfirmPassword('');
    Animated.timing(modeAnim, {
      toValue: nextMode === 'login' ? 0 : 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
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
        <View className="items-center">
          <Animated.View
            style={{
              opacity: modeAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
              transform: [
                {
                  translateY: modeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -6],
                  }),
                },
              ],
            }}
          >
            <Text className="text-base font-semibold text-sky-100 text-center">
              Sign in to continue
            </Text>
            <Text className="mt-1 text-[13px] text-sky-200/80 text-center">
              Monitor key parameters and analyze samples with image-based insights.
            </Text>
          </Animated.View>

          <Animated.View
            style={{
              position: 'absolute',
              opacity: modeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }),
              transform: [
                {
                  translateY: modeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [6, 0],
                  }),
                },
              ],
            }}
          >
            <Text className="text-base font-semibold text-sky-100 text-center">
              Create an account
            </Text>
            <Text className="mt-1 text-[13px] text-sky-200/80 text-center">
              Set up access to monitor samples and review predictions.
            </Text>
          </Animated.View>
        </View>

        <View className="mt-6 mb-4 rounded-full bg-slate-900/70 px-1 py-1 flex-row">
          <TouchableOpacity
            className={`flex-1 items-center rounded-full py-1.5 ${
              mode === 'login' ? 'bg-sky-900/60' : 'bg-transparent'
            }`}
            activeOpacity={0.85}
            onPress={() => switchMode('login')}
          >
            <Animated.Text
              className="text-[13px] font-semibold text-sky-100"
              style={{
                opacity: modeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0.7],
                }),
                transform: [
                  {
                    scale: modeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1.05, 1],
                    }),
                  },
                ],
              }}
            >
              Login
            </Animated.Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`ml-1 flex-1 items-center rounded-full py-1.5 ${
              mode === 'register' ? 'bg-sky-900/60' : 'bg-transparent'
            }`}
            activeOpacity={0.85}
            onPress={() => switchMode('register')}
          >
            <Animated.Text
              className="text-[13px] font-semibold text-sky-100"
              style={{
                opacity: modeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.7, 1],
                }),
                transform: [
                  {
                    scale: modeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 1.05],
                    }),
                  },
                ],
              }}
            >
              Register
            </Animated.Text>
          </TouchableOpacity>
        </View>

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

        {mode === 'register' && (
          <>
            <View className="h-3.5" />
            <InputField
              label="Confirm password"
              placeholder="Re-enter password"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </>
        )}

        {error ? (
          <Text className="mt-2 text-[12px] text-red-400">{error}</Text>
        ) : null}

        {!error && notice ? (
          <Text className="mt-2 text-[12px] text-emerald-400">{notice}</Text>
        ) : null}

        {canResend && (
          <TouchableOpacity
            className="mt-2 self-start"
            activeOpacity={0.8}
            onPress={async () => {
              const trimmedEmail = email.trim();

              if (!trimmedEmail) {
                setError('Please enter your email above before resending.');
                setNotice('');
                return;
              }

              const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
              if (!emailRegex.test(trimmedEmail)) {
                setError('Please enter a valid email address.');
                setNotice('');
                return;
              }

              setError('');
              setNotice('');
              setResending(true);
              try {
                const { error: resendError } = await supabase.auth.resend({
                  type: 'signup',
                  email: trimmedEmail,
                });

                if (resendError) {
                  console.log('Supabase resend error:', resendError);
                  setError(resendError.message || 'Unable to resend email. Please try again.');
                } else {
                  setNotice('Email sent. Please check your inbox to verify your account.');
                }
              } catch (e) {
                console.error('Unexpected resend error', e);
                setError('Unexpected error occurred. Please try again.');
              } finally {
                setResending(false);
              }
            }}
            disabled={resending}
          >
            <Text
              className={`text-[12px] font-semibold ${
                resending ? 'text-sky-500/60' : 'text-sky-300'
              }`}
            >
              {resending ? 'Resending email...' : 'Resend confirmation email'}
            </Text>
          </TouchableOpacity>
        )}

        <View className="h-5" />

        <PredictButton
          title={
            mode === 'login'
              ? loading
                ? 'Signing in...'
                : 'Continue'
              : loading
              ? 'Creating account...'
              : 'Create account'
          }
          onPress={mode === 'login' ? handleLogin : handleRegister}
          disabled={loading}
        />

        <TouchableOpacity className="mt-3.5" activeOpacity={0.7}>
          <Text className="text-[12px] text-sky-300">
            Need access? Contact your lab admin.
          </Text>
        </TouchableOpacity>
      </View>

    </KeyboardAvoidingView>
  );
};
export default LoginScreen;
