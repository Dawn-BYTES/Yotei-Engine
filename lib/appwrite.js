import { Client, Account, Avatars } from 'react-native-appwrite';

export const client = new Client()
    .setEndpoint('https://sgp.cloud.appwrite.io/v1') 
    .setProject('6a6c7a290002db7c5fd7')
    .setPlatform('dev.dawncore.yotei-engine');

export const account = new Account(client)
export const avatars = new Avatars(client)