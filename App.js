import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import './global.css';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import DataInputScreen from './screens/DataInputScreen';
import ContainerAnalysisScreen from './screens/ContainerAnalysisScreen';
import PredictionHistoryScreen from './screens/PredictionHistoryScreen';
import AnalysisScreen from './screens/AnalysisScreen';
import ProfileScreen from './screens/ProfileScreen';
import { supabase } from './utils/supabaseClient';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeScreen, setActiveScreen] = useState('home'); // 'home' | 'dataInput' | 'containerAnalysis' | 'predictionHistory' | 'analysis' | 'profile'

  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.warn('[Supabase] getSession error:', error.message);
        }
        if (isMounted) {
          setIsAuthenticated(!!data?.session);
        }
      } catch (e) {
        console.warn('[Supabase] Unexpected getSession error:', e);
      }
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) {
        setIsAuthenticated(!!session);
        if (!session) {
          setActiveScreen('home');
        }
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  let content = null;
  if (!isAuthenticated) {
    content = <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  } else if (activeScreen === 'home') {
    content = (
      <HomeScreen
        onNavigate={setActiveScreen}
        onLogout={() => {
          console.log('[Supabase] Attempting sign out');
          supabase.auth
            .signOut()
            .then(({ error }) => {
              if (error) {
                console.warn('[Supabase] signOut error:', error);
              } else {
                console.log('[Supabase] Signed out successfully');
              }
            })
            .catch((e) => {
              console.warn('[Supabase] signOut unexpected error:', e);
            });
        }}
      />
    );
  } else if (activeScreen === 'dataInput') {
    content = <DataInputScreen onNavigate={setActiveScreen} />;
  } else if (activeScreen === 'containerAnalysis') {
    content = <ContainerAnalysisScreen onNavigate={setActiveScreen} />;
  } else if (activeScreen === 'predictionHistory') {
    content = <PredictionHistoryScreen onNavigate={setActiveScreen} />;
  } else if (activeScreen === 'analysis') {
    content = <AnalysisScreen onNavigate={setActiveScreen} />;
  } else if (activeScreen === 'profile') {
    content = <ProfileScreen onNavigate={setActiveScreen} />;
  }

  return (
    <View className="flex-1 bg-aquadark">
      {content}
      <StatusBar style="light" />
    </View>
  );
}
