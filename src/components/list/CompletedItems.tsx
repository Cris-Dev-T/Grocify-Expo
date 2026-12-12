import { useGroceryStore } from '@/store/grocery-store';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Pressable, Text, View } from 'react-native';

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
    }).format(amount);

const CompletedItems = () => {
    const { removeItem, togglePurchased, items } = useGroceryStore();

    const completedItems = items.filter((item) => item.purchased);

    if (completedItems.length === 0) return null;

    // Suma (precio * cantidad) de todos los productos marcados como comprados
    const totalPurchased = completedItems.reduce(
        (acc, item) => acc + (item.price ?? 0) * item.quantity,
        0
    );

    return (
        <View className='mt-3 rounded-3xl border border-border bg-secondary p-4'>
            <View className='flex-row items-center justify-between'>
                <Text className='text-sm font-semibold uppercase tracking-[1px] text-secondary-foreground'>
                    Completed
                </Text>
                <Text className='text-xs font-semibold text-muted-foreground'>
                    {completedItems.length} {completedItems.length === 1 ? 'item' : 'items'}
                </Text>
            </View>

            {completedItems.map((item) => {
                const itemSubtotal = (item.price ?? 0) * item.quantity;

                return (
                    <View
                        key={item.id}
                        className='mt-3 flex-row items-center justify-between rounded-2xl border border-border bg-card px-3 py-2.5'
                    >
                        <View className='flex-1 flex-row items-center gap-2.5 pr-2'>
                            <Pressable
                                onPress={async () => {
                                    await togglePurchased(item.id);
                                }}
                                className='h-6 w-6 items-center justify-center rounded-full bg-success'
                            >
                                <Ionicons name='checkmark' size={12} color="#ffffff" />
                            </Pressable>

                            <View className='flex-1'>
                                <Text className='text-base text-muted-foreground line-through'>
                                    {item.name}
                                </Text>
                                <Text className='text-xs text-muted-foreground'>
                                    {item.quantity} × {formatCurrency(item.price ?? 0)} ={' '}
                                    <Text className='font-semibold text-foreground'>
                                        {formatCurrency(itemSubtotal)}
                                    </Text>
                                </Text>
                            </View>
                        </View>

                        <Pressable
                            onPress={async () => await removeItem(item.id)}
                            className='h-8 w-8 items-center justify-center rounded-xl bg-destructive'
                        >
                            <Ionicons name='trash' size={14} color="#d45f58" />
                        </Pressable>
                    </View>
                );
            })}

            {/* Resumen Total Comprado */}
            <View className='mt-4 flex-row items-center justify-between rounded-2xl border border-border bg-card px-4 py-3'>
                <View className='flex-row items-center gap-2'>
                    <Ionicons name='receipt-outline' size={18} color="#f97316" />
                    <Text className='text-sm font-semibold text-card-foreground'>
                        Total comprado
                    </Text>
                </View>
                <Text className='text-lg font-extrabold text-primary'>
                    {formatCurrency(totalPurchased)}
                </Text>
            </View>
        </View>
    );
};

export default CompletedItems;
