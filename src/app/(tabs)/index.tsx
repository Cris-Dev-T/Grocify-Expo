import CompletedItems from '@/components/list/CompletedItems';
import ListHeroCard from '@/components/list/ListHeroCard';
import PendingItemCard from '@/components/list/PendingItemCard';
import { useGroceryStore } from '@/store/grocery-store';
import { FlatList, Text, View } from 'react-native';

const ListScreen = () => {

    const { items } = useGroceryStore();

    const pendingItems = items.filter((item) => !item.purchased);


    return (

        <FlatList
            className='flex-1 bg-background'
            data={pendingItems}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <PendingItemCard item={item} />}
            contentContainerStyle={{ padding: 20, gap: 14, marginTop: 10 }}
            contentInsetAdjustmentBehavior='automatic'
            ListHeaderComponent={
                <View style={{ gap: 14, paddingTop: 20 }}>
                    <ListHeroCard />
                    <View className='flex-row items-center justify-between px-1'>
                        <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">Shopping items</Text>
                        <Text className='text-sm text-muted-foreground'>{pendingItems.length}</Text>
                    </View>
                </View>
            }
            ListFooterComponent={<CompletedItems />}
        />

    );
};

export default ListScreen;

