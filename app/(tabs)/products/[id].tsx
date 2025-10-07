import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useProducts } from "../../../hooks/useProducts";
import { ProductStatus } from "../../../types";

const getStatusColor = (status: ProductStatus) => {
    switch (status) {
        case "Đang bán":
            return "#38A169";
        case "Ngừng bán":
            return "#E53E3E";
        default:
            return "#718096";
    }
};

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { getProductById, loading } = useProducts();

    const product = getProductById(id);

    if (loading) return <ActivityIndicator size="large" />;
    if (!product)
        return <Text style={styles.errorText}>Không tìm thấy sản phẩm.</Text>;

    const statusColor = getStatusColor(product.status);

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>Tên sản phẩm</Text>
                <Text style={styles.valueName}>{product.name}</Text>

                <Text style={styles.label}>Giá tiền</Text>
                <Text style={styles.valuePrice}>
                    {product.price.toLocaleString("vi-VN")} VNĐ
                </Text>

                <Text style={styles.label}>Trạng thái</Text>
                <Text style={[styles.valueStatus, { color: statusColor }]}>
                    {product.status}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
    card: {
        backgroundColor: "white",
        padding: 25,
        borderRadius: 15,
        elevation: 3,
    },
    label: { fontSize: 16, color: "gray", marginTop: 20 },
    valueName: { fontSize: 28, fontWeight: "bold", color: "#2D3748" },
    valuePrice: { fontSize: 24, color: "#D69E2E", fontWeight: "500" },
    valueStatus: { fontSize: 22, fontWeight: "bold" },
    errorText: { textAlign: "center", marginTop: 50, fontSize: 18, color: "red" },
});