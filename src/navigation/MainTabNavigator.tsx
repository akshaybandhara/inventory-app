import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LayoutDashboard, Package, PlusCircle, Settings as SettingsIcon } from 'lucide-react-native';
import { DashboardScreen } from '../screens/main/DashboardScreen';
import { InventoryScreen } from '../screens/main/InventoryScreen';
import { AddProductScreen } from '../screens/main/AddProductScreen';
import { SettingsScreen } from '../screens/main/SettingsScreen';
import { COLORS } from '../theme';

const Tab = createBottomTabNavigator();

export const MainTabNavigator = ({ onLogout }: { onLogout: () => void }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: {
          height: 65,
          paddingBottom: 10,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color }) => <LayoutDashboard size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Stock"
        component={InventoryScreen}
        options={{
          tabBarIcon: ({ color }) => <Package size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Add"
        component={AddProductScreen}
        options={{
          tabBarIcon: ({ color }) => <PlusCircle size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        initialParams={{ onLogout }}
        options={{
          tabBarIcon: ({ color }) => <SettingsIcon size={24} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};
