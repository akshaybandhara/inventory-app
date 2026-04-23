import { useState } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { MainTabNavigator } from './src/navigation/MainTabNavigator';
import { COLORS } from './src/theme';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surface} />
      <NavigationContainer>
        {isLoggedIn ? (
          <MainTabNavigator onLogout={() => setIsLoggedIn(false)} />
        ) : (
          <AuthNavigator
            onLogin={() => setIsLoggedIn(true)}
            onRegister={() => setIsLoggedIn(true)}
          />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
