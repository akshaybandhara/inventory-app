import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Package, AlertCircle, TrendingUp, PlusCircle, ArrowDownToLine, ArrowUpFromLine, FileText, MoreHorizontal } from 'lucide-react-native';
import { COLORS, COMMON_STYLES, SPACING, SHADOWS } from '../../theme/index';
import { StatCard } from '../../components/StatCard';

const mockChartData = [
  { day: 'Mon', value: 40 },
  { day: 'Tue', value: 65 },
  { day: 'Wed', value: 45 },
  { day: 'Thu', value: 80 },
  { day: 'Fri', value: 120 },
  { day: 'Sat', value: 90 },
  { day: 'Sun', value: 50 },
];

const quickActions = [
  { icon: PlusCircle, label: 'Add Item', color: '#10b981', bg: '#d1fae5' },
  { icon: ArrowDownToLine, label: 'Receive', color: '#3b82f6', bg: '#dbeafe' },
  { icon: ArrowUpFromLine, label: 'Send', color: '#f59e0b', bg: '#fef3c7' },
  { icon: FileText, label: 'Report', color: '#8b5cf6', bg: '#ede9fe' },
];

const mockActivities = [
  { id: 1, action: 'Stock received', item: 'MacBook Air M2', qty: '+15', time: '10 mins ago', type: 'in' },
  { id: 2, action: 'Order fulfilled', item: 'Sony WH-1000XM5', qty: '-2', time: '2 hours ago', type: 'out' },
  { id: 3, action: 'Low stock alert', item: 'AirPods Pro', qty: '3 left', time: '5 hours ago', type: 'alert' },
];


export const DashboardScreen = () => {
  return (
    <View style={COMMON_STYLES.authContainer}>
      <ScrollView style={COMMON_STYLES.container} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: SPACING.lg, paddingBottom: 100 }}>
        <View style={{ paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm }}>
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

        <View style={styles.quickActionsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: SPACING.lg }}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionBtn}>
                <View style={[styles.actionIconBg, { backgroundColor: action.bg }]}>
                  <action.icon size={22} color={action.color} />
                </View>
                <Text style={styles.actionText}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={styles.chartTitle}>Weekly Revenue</Text>
              <Text style={styles.chartSubtitle}>+14.5% from last week</Text>
            </View>
            <TouchableOpacity>
              <MoreHorizontal size={20} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>
          <View style={styles.chartContainer}>
            {mockChartData.map((item) => (
              <View key={item.day} style={styles.chartColumn}>
                <View style={styles.chartBarBackground}>
                  <View style={[styles.chartBarFill, { height: `${(item.value / 120) * 100}%` }]} />
                </View>
                <Text style={styles.chartDayText}>{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>

        <View style={styles.activityList}>
          {mockActivities.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <View style={[styles.activityIconBg, 
                activity.type === 'in' ? { backgroundColor: '#d1fae5' } : 
                activity.type === 'out' ? { backgroundColor: '#fee2e2' } : 
                { backgroundColor: '#fef3c7' }
              ]}>
                {activity.type === 'in' && <ArrowDownToLine size={20} color="#10b981" />}
                {activity.type === 'out' && <ArrowUpFromLine size={20} color="#ef4444" />}
                {activity.type === 'alert' && <AlertCircle size={20} color="#f59e0b" />}
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{activity.action}</Text>
                <Text style={styles.activitySubtitle}>{activity.item}</Text>
              </View>
              <View style={styles.activityRight}>
                <Text style={[styles.activityQty, 
                  activity.type === 'in' ? { color: '#10b981' } : 
                  activity.type === 'out' ? { color: '#ef4444' } : 
                  { color: '#f59e0b' }
                ]}>{activity.qty}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
  },
  quickActionsContainer: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  actionBtn: {
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  actionIconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chartCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    padding: SPACING.lg,
    borderRadius: 20,
    ...SHADOWS.sm,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  chartSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
  },
  chartColumn: {
    alignItems: 'center',
    width: 32,
  },
  chartBarBackground: {
    width: 14,
    height: 100,
    backgroundColor: COLORS.background,
    borderRadius: 7,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  chartBarFill: {
    width: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 7,
  },
  chartDayText: {
    marginTop: 10,
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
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
  activityCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    marginBottom: SPACING.md,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  activityIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  activitySubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  activityRight: {
    alignItems: 'flex-end',
  },
  activityQty: {
    fontSize: 14,
    fontWeight: '700',
  },
  activityTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});
