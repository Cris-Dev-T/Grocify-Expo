import { GroceryItem, useGroceryStore } from '@/store/grocery-store'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useState } from 'react'
import { Pressable, Text, TextInput, View } from 'react-native'

const priorityPillBg = {
    low: "bg-priority-low",
    medium: "bg-priority-medium",
    high: "bg-priority-high",
}

const priorityPillText = {
    low: "text-priority-low-foreground",
    medium: "text-priority-medium-foreground",
    high: "text-priority-high-foreground",
}

const PendingItemCard = ({ item }: { item: GroceryItem }) => {
    const { removeItem, updateQuantity, updatePrice, togglePurchased } = useGroceryStore();

    // Estados locales para editar el precio rápido al tocarlo
    const [isEditingPrice, setIsEditingPrice] = useState(false);
    const [priceText, setPriceText] = useState(String(item.price ?? 0));

    const handleSavePrice = () => {
        setIsEditingPrice(false);
        const parsed = parseFloat(priceText.replace(',', '.'));
        const validPrice = isNaN(parsed) ? 0 : Math.max(0, parsed);
        setPriceText(String(validPrice));
        if (validPrice !== item.price) {
            updatePrice(item.id, validPrice);
        }
    };

    const formattedPrice = new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
    }).format(item.price ?? 0);

    return (
        <View className='rounded-3xl border border-border bg-card p-4'>
            <View className='flex-row items-start gap-3'>
                <Pressable
                    className='mt-1 size-6 items-center justify-center rounded-full border-2 border-border bg-card'
                    onPress={() => togglePurchased(item.id)}
                />

                <View className='flex-1'>
                    <View className='flex-row items-center justify-between gap-2'>
                        <Text className='flex-1 text-lg font-semibold text-card-foreground'>{item.name}</Text>
                        <View className={`rounded-full px-3 py-1 ${priorityPillBg[item.priority]}`}>
                            <Text className={`text-xs font-bold uppercase ${priorityPillText[item.priority]}`}>
                                {item.priority}
                            </Text>
                        </View>
                    </View>

                    {/* Categoría + Precio destacado en naranja primary */}
                    <View className='mt-2 flex-row items-center gap-2'>
                        <View className='rounded-full bg-secondary px-3 py-1'>
                            <Text className='text-xs font-semibold text-secondary-foreground'>{item.category}</Text>
                        </View>

                        {isEditingPrice ? (
                            <View className='flex-row items-center rounded-full border border-primary bg-background px-2.5 py-0.5'>
                                <Text className='text-xs font-bold text-primary'>$</Text>
                                <TextInput
                                    value={priceText}
                                    onChangeText={setPriceText}
                                    keyboardType='decimal-pad'
                                    autoFocus
                                    selectTextOnFocus
                                    onBlur={handleSavePrice}
                                    onSubmitEditing={handleSavePrice}
                                    className='min-w-[50px] py-0 text-xs font-bold text-foreground'
                                />
                            </View>
                        ) : (
                            <Pressable
                                onPress={() => {
                                    setPriceText(String(item.price ?? 0));
                                    setIsEditingPrice(true);
                                }}
                                className='flex-row items-center gap-1 rounded-full bg-primary/15 px-3 py-1'
                            >
                                <Text className='text-xs font-bold text-primary'>
                                    {formattedPrice}
                                </Text>
                                <Ionicons name='pencil' size={12} color='#f97316' />
                            </Pressable>
                        )}
                    </View>

                    <View className='mt-3 flex-row items-center gap-2'>
                        <Pressable
                            className='h-8 w-8 items-center justify-center rounded-xl border border-border bg-muted'
                            onPress={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        >
                            <Ionicons name='remove' size={12} color="#3b5a4a" />
                        </Pressable>

                        <Text className='min-w-9 text-center text-base font-semibold text-foreground'>{item.quantity}</Text>

                        <Pressable
                            className='h-8 w-8 items-center justify-center rounded-xl border border-border bg-muted'
                            onPress={() => updateQuantity(item.id, Math.max(1, item.quantity + 1))}
                        >
                            <Ionicons name='add' size={12} color="#3b5a4a" />
                        </Pressable>
                    </View>
                </View>

                <Pressable
                    className='h-9 w-9 items-center justify-center rounded-xl bg-destructive'
                    onPress={() => removeItem(item.id)}
                >
                    <Ionicons name='trash' size={14} color="#d45f58" />
                </Pressable>
            </View>
        </View>
    )
}

export default PendingItemCard
