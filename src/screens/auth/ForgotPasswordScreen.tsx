import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, COMMON_STYLES, SPACING } from '../../theme/index';

export const ForgotPasswordScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={COMMON_STYLES.authScrollContainer}>
      <View style={COMMON_STYLES.authHeader}>
        <Text style={COMMON_STYLES.authTitle}>Reset Password</Text>
        <Text style={COMMON_STYLES.authSubtitle}>Enter your email to receive a reset link</Text>
      </View>

      <View style={COMMON_STYLES.form}>
        <Text style={COMMON_STYLES.label}>Email Address</Text>
        <TextInput
          placeholder="admin@shop.com"
          style={COMMON_STYLES.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity style={COMMON_STYLES.submitBtn}>
          <Text style={COMMON_STYLES.submitBtnText}>Send Reset Link</Text>
        </TouchableOpacity>

        <View style={styles.authFooter}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.footerLink}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  authFooter: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.lg,
  },
  footerLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
