import { Product } from "@/types";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text } from "react-native";
import ProductForm from "../../../components/ProductForm";
import { useProducts } from "../../../hooks/useProducts";

export default function EditProductScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const { getProductById, updateProduct, loading } = useProducts();

    const product = getProductById(id);

    const handleUpdateProduct = async (data: Omit<Product, "id">) => {
        if (product) {
            await updateProduct({ ...product, ...data });
            if (router.canGoBack()) {
                router.back();
            }
        }
    };

    if (loading) return <ActivityIndicator size="large" />;
    if (!product)
        return <Text style={styles.errorText}>Không tìm thấy sản phẩm.</Text>;

    return (
        <ScrollView style={styles.container}>
            <ProductForm
                onSubmit={handleUpdateProduct}
                initialValues={product}
                submitButtonText="Cập nhật"
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "white" },
    errorText: { textAlign: "center", marginTop: 50, fontSize: 18, color: "red" },
});