import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, SHADOWS, SPACING } from '../theme';
import { Product } from '../data/mockData';

export const ProductItem = ({ item }: { item: Product }) => (
  <TouchableOpacity style={[styles.productItem, SHADOWS.sm]}>
    <View style={styles.productInfo}>
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productSku}>{item.sku}</Text>
    </View>
    <View style={styles.productMeta}>
      <View style={[
        styles.stockBadge,
        { backgroundColor: item.stock === 0 ? COLORS.error + '15' : item.stock < 10 ? COLORS.warning + '15' : COLORS.success + '15' }
      ]}>
        <Text style={[
          styles.stockText,
          { color: item.stock === 0 ? COLORS.error : item.stock < 10 ? COLORS.warning : COLORS.success }
        ]}>
          {item.stock} in stock
        </Text>
      </View>
      <Text style={styles.productPrice}>${item.price}</Text>
    </View>
    <ChevronRight size={18} color={COLORS.textSecondary} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  productItem: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  productSku: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  productMeta: {
    alignItems: 'flex-end',
    marginRight: 12,
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 4,
  },
  stockText: {
    fontSize: 10,
    fontWeight: '600',
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
});
