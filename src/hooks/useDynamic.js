import { useReactiveClient } from '@dynamic-labs/react-hooks';
import { dynamicClient } from '../services/dynamicClient';

export const useDynamic = () => {
  const client = useReactiveClient(dynamicClient);
  
  // Debug the client structure
const keys = (o) => (o ? Object.keys(o) : []);
 console.log('🔧 Dynamic Client Debug:', {
  clientKeys: keys(client),
  hasAuth: !!client.auth,
  authKeys: keys(client?.auth),
  hasUI: !!client.ui,
  uiKeys: keys(client?.ui),
  hasReactNative: !!client.reactNative,
  rnKeys: keys(client?.reactNative),
  hasWallets: !!client.wallets,
  walletsKeys: keys(client?.wallets),
  version: client?.sdk?.version,
 });

  return client;
};