import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Package, AlertCircle, TrendingUp } from 'lucide-react-native';
import { COLORS, COMMON_STYLES, SPACING } from '../../theme/index';
import { StatCard } from '../../components/StatCard';
import { SafeAreaView } from 'react-native-safe-area-context';

export const DashboardScreen = () => {
  return (
    <SafeAreaView style={COMMON_STYLES.authContainer}>
      <ScrollView style={COMMON_STYLES.container} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: SPACING.xl, paddingBottom: 100 }}>
        <View style={COMMON_STYLES.header}>
          <Text style={COMMON_STYLES.title}>Inventory Overview</Text>
          <Text style={COMMON_STYLES.subtitle}>Welcome back, Admin</Text>
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            title="Total Products"
            value="1,240"
            icon={Package}
            color={COLORS.primary}
          />
          <StatCard
            title="Low Stock"
            value="12"
            icon={AlertCircle}
            color={COLORS.warning}
          />
          <StatCard
            title="Out of Stock"
            value="3"
            icon={AlertCircle}
            color={COLORS.error}
          />
          <StatCard
            title="Stock Value"
            value="$45.2k"
            icon={TrendingUp}
            color={COLORS.success}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>

        <View style={styles.activityList}>
          {[1, 2, 3].map((i) => (
            <View key={i} style={styles.activityItem}>
              <View style={styles.activityDot} />
              <View>
                <Text style={styles.activityText}>Stock updated for <Text style={{ fontWeight: '600' }}>iPhone 15 Pro</Text></Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  activityList: {
    paddingHorizontal: SPACING.lg,
  },
  activityItem: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    alignItems: 'flex-start',
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: 6,
    marginRight: 12,
  },
  activityText: {
    fontSize: 14,
    color: COLORS.text,
  },
  activityTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});
