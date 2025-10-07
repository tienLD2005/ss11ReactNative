import { Stack } from "expo-router";

export default function ProductLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Danh sách Sản phẩm" }} />
            <Stack.Screen
                name="add"
                options={{ title: "Thêm sản phẩm mới", presentation: "modal" }}
            />
            <Stack.Screen name="[id]" options={{ title: "Chi tiết sản phẩm" }} />
            <Stack.Screen
                name="edit"
                options={{ title: "Chỉnh sửa sản phẩm", presentation: "modal" }}
            />
        </Stack>
    );
}