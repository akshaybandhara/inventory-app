import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { COLORS, COMMON_STYLES } from '../../theme/index';

export const SettingsScreen = ({ navigation, route }: any) => {
  const { onLogout } = route.params || {};

  return (
    <View style={COMMON_STYLES.container}>
      <View style={COMMON_STYLES.header}>
        <Text style={COMMON_STYLES.title}>Settings</Text>
      </View>
      <View style={COMMON_STYLES.form}>
        <TouchableOpacity
          style={[COMMON_STYLES.submitBtn, { backgroundColor: COLORS.error, marginTop: 0 }]}
          onPress={() => onLogout && onLogout()}
        >
          <Text style={COMMON_STYLES.submitBtnText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
