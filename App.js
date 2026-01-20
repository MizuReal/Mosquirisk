import React, { useState } from 'react';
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

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeScreen, setActiveScreen] = useState('home'); // 'home' | 'dataInput' | 'containerAnalysis' | 'predictionHistory' | 'analysis' | 'profile'

  let content = null;
  if (!isAuthenticated) {
    content = <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  } else if (activeScreen === 'home') {
    content = <HomeScreen onNavigate={setActiveScreen} />;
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
