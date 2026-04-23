import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, COMMON_STYLES, SPACING } from '../../theme/index';



export const RegisterScreen = ({ navigation, route }: any) => {
  const { onRegister } = route.params || {};

  return (
    <SafeAreaView style={COMMON_STYLES.authContainer}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: SPACING.xl, paddingBottom: 100 }}
      >
        <View style={COMMON_STYLES.authHeader}>
          <Text style={COMMON_STYLES.authTitle}>Create Account</Text>
          <Text style={COMMON_STYLES.authSubtitle}>Start managing your shop today</Text>
        </View>

        <View style={COMMON_STYLES.form}>
          <Text style={COMMON_STYLES.label}>Business Name</Text>
          <TextInput placeholder="e.g. Metro Electronics" style={COMMON_STYLES.input} />

          <Text style={COMMON_STYLES.label}>Owner Name</Text>
          <TextInput placeholder="John Doe" style={COMMON_STYLES.input} />

          <View style={COMMON_STYLES.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={COMMON_STYLES.label}>Phone Number</Text>
              <TextInput placeholder="+1 234 567 890" style={COMMON_STYLES.input} keyboardType="phone-pad" />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={COMMON_STYLES.label}>Business Type</Text>
              <TextInput placeholder="e.g. Retail" style={COMMON_STYLES.input} />
            </View>
          </View>

          <Text style={COMMON_STYLES.label}>Business Address</Text>
          <TextInput
            placeholder="123 Market St, Suite 100"
            style={[COMMON_STYLES.input, { height: 80, paddingTop: 12 }]}
            multiline
          />

          <Text style={COMMON_STYLES.label}>Tax / GST ID (Optional)</Text>
          <TextInput placeholder="TAX-12345678" style={COMMON_STYLES.input} />

          <View style={styles.divider} />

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

          <TouchableOpacity style={COMMON_STYLES.submitBtn} onPress={() => onRegister && onRegister()}>
            <Text style={COMMON_STYLES.submitBtnText}>Create Business Account</Text>
          </TouchableOpacity>

          <View style={styles.authFooter}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.footerLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.lg,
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
