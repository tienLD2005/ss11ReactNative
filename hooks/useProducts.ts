import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";
import { Product } from "../types";

const STORAGE_KEY = "@products_v2";

export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const getProducts = useCallback(async () => {
        try {
            setLoading(true);
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            const productsFromStorage =
                jsonValue != null ? JSON.parse(jsonValue) : [];
            setProducts(productsFromStorage);
        } catch (e) {
            console.error("Lỗi khi tải sản phẩm:", e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getProducts();
    }, [getProducts]);

    const saveProductsToStorage = async (productsToSave: Product[]) => {
        try {
            const jsonValue = JSON.stringify(productsToSave);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        } catch (e) {
            console.error("Lỗi khi lưu sản phẩm:", e);
        }
    };

    const addProduct = async (product: Omit<Product, "id">) => {
        const newProduct: Product = { ...product, id: `product_${Date.now()}` };
        const updatedProducts = [...products, newProduct];
        setProducts(updatedProducts);
        await saveProductsToStorage(updatedProducts);
    };

    const updateProduct = async (updatedProduct: Product) => {
        const updatedProducts = products.map((p) =>
            p.id === updatedProduct.id ? updatedProduct : p
        );
        setProducts(updatedProducts);
        await saveProductsToStorage(updatedProducts);
    };

    const deleteProduct = async (id: string) => {
        const updatedProducts = products.filter((p) => p.id !== id);
        setProducts(updatedProducts);
        await saveProductsToStorage(updatedProducts);
    };

    const getProductById = (id: string): Product | undefined => {
        return products.find((p) => p.id === id);
    };

    return {
        products,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
        refreshProducts: getProducts,
    };
};