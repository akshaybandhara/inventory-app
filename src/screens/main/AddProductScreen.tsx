import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { COMMON_STYLES } from '../../theme/index';

export const AddProductScreen = () => {
  return (
    <ScrollView style={COMMON_STYLES.container}>
      <View style={COMMON_STYLES.header}>
        <Text style={COMMON_STYLES.title}>Add New Product</Text>
      </View>
      <View style={COMMON_STYLES.form}>
        <Text style={COMMON_STYLES.label}>Product Name</Text>
        <TextInput placeholder="e.g. Sony WH-1000XM5" style={COMMON_STYLES.input} />

        <View style={COMMON_STYLES.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={COMMON_STYLES.label}>SKU</Text>
            <TextInput placeholder="SNY-WH-BK" style={COMMON_STYLES.input} />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={COMMON_STYLES.label}>Category</Text>
            <TextInput placeholder="Electronics" style={COMMON_STYLES.input} />
          </View>
        </View>

        <View style={COMMON_STYLES.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={COMMON_STYLES.label}>Price ($)</Text>
            <TextInput placeholder="349.99" keyboardType="numeric" style={COMMON_STYLES.input} />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={COMMON_STYLES.label}>Initial Stock</Text>
            <TextInput placeholder="0" keyboardType="numeric" style={COMMON_STYLES.input} />
          </View>
        </View>

        <TouchableOpacity style={COMMON_STYLES.submitBtn}>
          <Text style={COMMON_STYLES.submitBtnText}>Create Product</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
