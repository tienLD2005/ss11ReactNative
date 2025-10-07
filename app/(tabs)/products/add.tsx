import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import ProductForm from "../../../components/ProductForm";
import { useProducts } from "../../../hooks/useProducts";
import { Product } from "../../../types";

export default function AddProductScreen() {
    const router = useRouter();
    const { addProduct } = useProducts();

    const handleAddProduct = async (data: Omit<Product, "id">) => {
        await addProduct(data);
        if (router.canGoBack()) {
            router.back();
        }
    };

    return (
        <ScrollView style={styles.container}>
            <ProductForm
                onSubmit={handleAddProduct}
                submitButtonText="Thêm sản phẩm"
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "white" },
});