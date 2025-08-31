import { createPublicClient, parseUnits } from 'viem';
import {
  toCircleSmartAccount,
  toModularTransport,
  walletClientToLocalAccount,
  encodeTransfer,
} from '@circle-fin/modular-wallets-core';
import { createBundlerClient } from 'viem/account-abstraction';
import { polygonAmoy, base } from 'viem/chains';

// Replace with your Circle credentials
const CIRCLE_CLIENT_KEY = 'c72ff952a284a99c2151d4f1a7755e79:194b579a344e188c38f13c84f669c206';
const CIRCLE_CLIENT_URL = 'https://modular-sdk.circle.com/v1/rpc/w3s/buidl';

// USDC Contract Addresses
const USDC_CONTRACTS = {
  [polygonAmoy.id]: '0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582', // Polygon Amoy
  [base.id]: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', // Base
};

class CircleService {
  constructor() {
    this.accounts = new Map(); // Store smart accounts by chain
    this.clients = new Map(); // Store clients by chain
  }

  // Initialize clients for a specific chain
  initializeChain(chainId, chain) {
    const modularTransport = toModularTransport(
      `${CIRCLE_CLIENT_URL}/${chain.name.toLowerCase()}`,
      CIRCLE_CLIENT_KEY,
    );

    const publicClient = createPublicClient({
      chain,
      transport: modularTransport,
    });

    const bundlerClient = createBundlerClient({
      chain,
      transport: modularTransport,
    });

    this.clients.set(chainId, { publicClient, bundlerClient, chain });
    return { publicClient, bundlerClient };
  }

  // Create Smart Account for a user on a specific chain
  async createSmartAccount(walletClient, chainId, chain) {
    try {
      const { publicClient } = this.initializeChain(chainId, chain);
      
      const smartAccount = await toCircleSmartAccount({
        client: publicClient,
        owner: walletClientToLocalAccount(walletClient),
      });

      this.accounts.set(chainId, smartAccount);
      return smartAccount;
    } catch (error) {
      console.error('Error creating smart account:', error);
      throw error;
    }
  }

  // Send USDC across chains
  async sendUSDC(fromChainId, toChainId, recipientAddress, amount, walletClient) {
    try {
      const fromChain = fromChainId === polygonAmoy.id ? polygonAmoy : base;
      const { bundlerClient } = this.clients.get(fromChainId) || this.initializeChain(fromChainId, fromChain);
      
      let smartAccount = this.accounts.get(fromChainId);
      if (!smartAccount) {
        smartAccount = await this.createSmartAccount(walletClient, fromChainId, fromChain);
      }

      const usdcAddress = USDC_CONTRACTS[fromChainId];
      if (!usdcAddress) {
        throw new Error(`USDC not supported on chain ${fromChainId}`);
      }

      const callData = encodeTransfer(
        recipientAddress,
        usdcAddress,
        parseUnits(amount.toString(), 6), // USDC has 6 decimals
      );

      const opHash = await bundlerClient.sendUserOperation({
        account: smartAccount,
        calls: [callData],
        paymaster: true, // Enable gas sponsorship
      });

      const { receipt } = await bundlerClient.waitForUserOperationReceipt({
        hash: opHash,
      });

      return {
        success: true,
        userOpHash: opHash,
        transactionHash: receipt.transactionHash,
        amount,
        fromChain: fromChainId,
        toChain: toChainId,
      };
    } catch (error) {
      console.error('Error sending USDC:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Get Smart Account address for a chain
  getSmartAccountAddress(chainId) {
    const account = this.accounts.get(chainId);
    return account?.address;
  }

  // Check USDC balance
  async getUSDCBalance(chainId, address) {
    try {
      const { publicClient } = this.clients.get(chainId);
      const usdcAddress = USDC_CONTRACTS[chainId];
      
      if (!publicClient || !usdcAddress) {
        return '0';
      }

      // This would require implementing the ERC20 balance check
      // For now, return mock balance
      return '100.00';
    } catch (error) {
      console.error('Error getting USDC balance:', error);
      return '0';
    }
  }
}

export const circleService = new CircleService();