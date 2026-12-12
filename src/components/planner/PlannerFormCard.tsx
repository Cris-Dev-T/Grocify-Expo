import { GroceryCategory, GroceryPriority, useGroceryStore } from '@/store/grocery-store';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { ComponentProps, useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';

const categories: GroceryCategory[] = ["Produce", "Dairy", "Bakery", "Pantry", "Snacks"];
const priorities: GroceryPriority[] = ["low", "medium", "high"];

type FA6SolidName = Extract<ComponentProps<typeof FontAwesome6>, { iconStyle: 'solid' }>['name'];

const categoryIcons: Record<GroceryCategory, FA6SolidName> = {
    Produce: "leaf",
    Dairy: "cow",
    Bakery: "bread-slice",
    Pantry: "box-open",
    Snacks: "cookie-bite",
}

const priorityIcons: Record<GroceryPriority, FA6SolidName> = {
    high: "bolt",
    medium: "compass",
    low: "seedling",
};

const PlannerFormCard = () => {
    const { error, addItem } = useGroceryStore();

    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("1");
    const [price, setPrice] = useState(""); // <-- 1. Nuevo estado para el precio
    const [category, setCategory] = useState<GroceryCategory>("Produce");
    const [priority, setPriority] = useState<GroceryPriority>("medium");

    const canCreate = name.trim().length > 0;

    const handlleQuantityChange = (value: string) => {
        setQuantity(value.replace(/[^0-9]/g, ""));
    }

    // <-- 2. Permite números y un solo punto decimal (ej. 12.50)
    const handlePriceChange = (value: string) => {
        const cleaned = value.replace(/[^0-9.]/g, "");
        const parts = cleaned.split(".");
        if (parts.length > 2) return;
        setPrice(cleaned);
    }

    const createItem = async () => {
        await addItem({
            name: name.trim(),
            category,
            priority,
            quantity: Number(quantity) || 1,
            price: parseFloat(price) || 0, // <-- 3. Enviamos el precio al store
        });

        Alert.alert("Success", "Item created succesfully");
        setName("");
        setQuantity("1");
        setPrice(""); // <-- Limpiamos el campo precio
        setCategory("Produce");
        setPriority("medium");
    }

    return (
        <View className='rounded-3xl border border-border bg-card p-4'>
            {/* NAME */}
            <Text className='text-sm font-semibold text-foreground'>Item name</Text>
            <View className='mt-2 flex-row items-center rounded-2xl border border-border bg-muted px-4 py-3'>
                <FontAwesome6 name="bag-shopping" iconStyle="solid" size={13} color="#5b7567" />
                <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder='Ex: Blueberries'
                    className='ml-3 flex-1 text-base text-foreground'
                    placeholderTextColor="#8aa397"
                />
            </View>

            {/* QUANTITY & PRICE LADO A LADO */}
            <View className='mt-4 flex-row gap-3'>
                <View className='flex-1'>
                    <Text className='text-sm font-semibold text-foreground'>Quantity</Text>
                    <View className='mt-2 flex-row items-center rounded-2xl border border-border bg-muted px-4 py-3'>
                        <FontAwesome6 name="hashtag" iconStyle="solid" size={13} color="#5b7567" />
                        <TextInput
                            value={quantity}
                            onChangeText={handlleQuantityChange}
                            keyboardType='number-pad'
                            placeholder='1'
                            className='ml-3 flex-1 text-base text-foreground'
                            placeholderTextColor="#8aa397"
                        />
                    </View>
                </View>

                <View className='flex-1'>
                    <Text className='text-sm font-semibold text-foreground'>Price</Text>
                    <View className='mt-2 flex-row items-center rounded-2xl border border-border bg-muted px-4 py-3'>
                        <FontAwesome6 name="dollar-sign" iconStyle="solid" size={13} color="#5b7567" />
                        <TextInput
                            value={price}
                            onChangeText={handlePriceChange}
                            keyboardType='decimal-pad'
                            placeholder='0.00'
                            className='ml-3 flex-1 text-base text-foreground'
                            placeholderTextColor="#8aa397"
                        />
                    </View>
                </View>
            </View>

            {/* CATEGORIES */}
            <Text className='mt-4 text-sm font-semibold text-foreground'>Category</Text>
            <View className='mt-2 flex-row flex-wrap gap-2'>
                {categories.map((option) => {
                    const active = option === category;
                    return (
                        <Pressable
                            key={option}
                            onPress={() => setCategory(option)}
                            className={`flex-row items-center rounded-full px-4 py-2 ${active ? "bg-primary" : "bg-secondary"}`}
                        >
                            <FontAwesome6
                                name={categoryIcons[option]}
                                size={12}
                                color={active ? "#fff" : "#486856"}
                                iconStyle="solid"
                            />
                            <Text className={`ml-2 text-sm font-semibold ${active ? "text-primary-foreground" : "text-secondary-foreground"}`}>{option}</Text>
                        </Pressable>
                    )
                })}
            </View>

            {/* PRIORITY */}
            <Text className='mt-4 text-sm font-semibold text-foreground'>Priority</Text>
            <View className='mt-2 flex-row flex-wrap gap-2'>
                {priorities.map((option) => {
                    const active = option === priority;
                    return (
                        <Pressable
                            key={option}
                            onPress={() => setPriority(option)}
                            className={`flex-row items-center rounded-full px-4 py-2 ${active ? "bg-primary" : "bg-secondary"}`}
                        >
                            <FontAwesome6
                                name={priorityIcons[option]}
                                size={12}
                                color={active ? "#fff" : "#486856"}
                                iconStyle="solid"
                            />
                            <Text className={`ml-2 text-sm font-semibold ${active ? "text-primary-foreground" : "text-secondary-foreground"}`}>{option}</Text>
                        </Pressable>
                    )
                })}
            </View>

            {/* BUTTON */}
            <Pressable
                className={`mt-5 flex-row items-center justify-center rounded-2xl py-3 ${canCreate ? "bg-primary" : "bg-muted"}`}
                onPress={createItem}
                disabled={!canCreate}
            >
                <FontAwesome6 name='plus' iconStyle='solid' size={14} color={canCreate ? "#ffffff" : "#7a9386"} />
                <Text className={`ml-2 text-base font-semibold ${canCreate ? "text-primary-foreground" : "text-muted-foreground"}`}>
                    Add to grocery List
                </Text>
            </Pressable>

            {error ? (
                <View className='mt-3 rounded-2xl border border-destructive bg-destructive px-3 py-2'>
                    <Text className='text-sm text-white text-center uppercase'>{error}</Text>
                </View>
            ) : null}
        </View>
    )
}

export default PlannerFormCard
