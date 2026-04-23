import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LayoutDashboard } from 'lucide-react-native';
import { COLORS, COMMON_STYLES, SPACING } from '../../theme/index';

export const LoginScreen = ({ navigation, route }: any) => {
  const { onLogin } = route.params || {};

  return (
    <SafeAreaView style={COMMON_STYLES.authScrollContainer}>
      <View style={COMMON_STYLES.authHeader}>
        <LayoutDashboard size={64} color={COLORS.primary} strokeWidth={1.5} />
        <Text style={COMMON_STYLES.authTitle}>Inventory Pro</Text>
        <Text style={COMMON_STYLES.authSubtitle}>Sign in to manage your stock</Text>
      </View>

      <View style={COMMON_STYLES.form}>
        <Text style={COMMON_STYLES.label}>Email Address</Text>
        <TextInput
          placeholder="admin@shop.com"
          style={COMMON_STYLES.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={COMMON_STYLES.label}>Password</Text>
        <TextInput
          placeholder="••••••••"
          style={COMMON_STYLES.input}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.forgotPassLink}
          onPress={() => navigation.navigate('ForgotPassword')}
        >
          <Text style={styles.forgotPassText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={COMMON_STYLES.submitBtn} onPress={() => onLogin && onLogin()}>
          <Text style={COMMON_STYLES.submitBtnText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.authFooter}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.footerLink}>Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  forgotPassLink: {
    alignSelf: 'flex-end',
    marginBottom: SPACING.md,
  },
  forgotPassText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  authFooter: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.lg,
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  footerLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
