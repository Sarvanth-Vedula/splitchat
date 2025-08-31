import { createClient } from '@dynamic-labs/client';
import { WebExtension } from '@dynamic-labs/web-extension';
import { ReactNativeExtension } from '@dynamic-labs/react-native-extension';
import { ViemExtension } from '@dynamic-labs/viem-extension';

const envid = process.env.EXPO_PUBLIC_ENVIRONMENT_ID || '01030a35-a37c-4897-8070-c9f36a29179a';

export const dynamicClient = createClient({
  environmentId: envid,
})
  .extend(WebExtension())
  .extend(ReactNativeExtension())
  .extend(ViemExtension());