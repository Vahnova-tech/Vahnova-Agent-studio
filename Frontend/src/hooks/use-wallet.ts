import { useState, useCallback } from "react";

interface WalletState {
  connected: boolean;
  address: string | null;
  network: string;
  balance: number;
}

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    address: null,
    network: "Ethereum",
    balance: 0,
  });
  const [connecting, setConnecting] = useState(false);

  const connect = useCallback(async () => {
    setConnecting(true);
    // Simulate wallet connection
    await new Promise((r) => setTimeout(r, 1500));
    setWallet({
      connected: true,
      address: "0x1a2B3c4D5e6F7890AbCdEf1234567890aBcDeF12",
      network: "Ethereum",
      balance: 12.5,
    });
    setConnecting(false);
  }, []);

  const disconnect = useCallback(() => {
    setWallet({ connected: false, address: null, network: "Ethereum", balance: 0 });
  }, []);

  const shortenedAddress = wallet.address
    ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`
    : null;

  return { ...wallet, shortenedAddress, connecting, connect, disconnect };
}
