import { Ionicons } from "@expo/vector-icons";
import { Stack, useFocusEffect, useRouter } from "expo-router";
import React from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useProducts } from "../../../hooks/useProducts";
import { Product, ProductStatus } from "../../../types";

const getStatusStyle = (status: ProductStatus) => {
    switch (status) {
        case "Đang bán":
            return {
                borderColor: "#38A169",
                color: "#38A169",
            };
        case "Ngừng bán":
            return {
                borderColor: "#E53E3E",
                color: "#E53E3E",
            };
        case "Chưa bán":
        default:
            return {
                borderColor: "#718096",
                color: "#718096",
            };
    }
};

export default function ProductListScreen() {
    const router = useRouter();
    const { products, loading, deleteProduct, refreshProducts } = useProducts();

    useFocusEffect(
        React.useCallback(() => {
            refreshProducts();
        }, [])
    );

    const handleDeletePress = (id: string) => {
        Alert.alert("Xóa sản phẩm", "Bạn có chắc chắn muốn xóa sản phẩm này?", [
            { text: "Hủy", style: "cancel" },
            { text: "Xóa", onPress: () => deleteProduct(id), style: "destructive" },
        ]);
    };

    const renderItem = ({ item }: { item: Product }) => {
        const statusStyle = getStatusStyle(item.status);

        return (
            <TouchableOpacity
                style={styles.itemContainer}
                onPress={() => router.push(`/products/${item.id}`)}
            >
                <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>
                        {item.price.toLocaleString("vi-VN")} VNĐ
                    </Text>
                    <View
                        style={[
                            styles.statusBadge,
                            { borderColor: statusStyle.borderColor },
                        ]}
                    >
                        <Text style={{ color: statusStyle.color, fontWeight: "bold" }}>
                            {item.status}
                        </Text>
                    </View>
                </View>
                <View style={styles.actions}>
                    <TouchableOpacity
                        onPress={() =>
                            router.push({
                                pathname: "/products/edit",
                                params: { id: item.id },
                            })
                        }
                    >
                        <Ionicons name="pencil-outline" size={24} color="#007AFF" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={{ marginLeft: 15 }}
                        onPress={() => handleDeletePress(item.id)}
                    >
                        <Ionicons name="trash-outline" size={24} color="#E53E3E" />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        );
    };

    if (loading) {
        return <ActivityIndicator size="large" style={{ flex: 1 }} />;
    }

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    headerRight: () => (
                        <TouchableOpacity onPress={() => router.push("/products/add")}>
                            <Ionicons name="add-circle" size={32} color="#38A169" />
                        </TouchableOpacity>
                    ),
                }}
            />
            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Chưa có sản phẩm nào.</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f5f5f5" },
    itemContainer: {
        backgroundColor: "white",
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        elevation: 2,
    },
    itemInfo: { flex: 1, marginRight: 10 },
    itemName: { fontSize: 18, fontWeight: "bold" },
    itemPrice: { fontSize: 16, color: "gray", marginVertical: 4 },
    statusBadge: {
        marginTop: 5,
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderWidth: 1.5,
        borderRadius: 12,
        alignSelf: "flex-start",
    },
    actions: { flexDirection: "row", alignItems: "center" },
    emptyText: { textAlign: "center", marginTop: 50, fontSize: 16 },
});