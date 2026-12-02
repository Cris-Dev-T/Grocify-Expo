import { useClerk, useUser } from '@clerk/expo';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const Page = () => {
    const { user } = useUser();
    const { signOut } = useClerk();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome</Text>
            <Text>Hello {user?.emailAddresses[0]?.emailAddress}</Text>

            <Pressable style={styles.button} onPress={() => signOut()}>
                <Text style={styles.buttonText}>Sign out</Text>
            </Pressable>
        </View>
    );
};

export default Page;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#000',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
