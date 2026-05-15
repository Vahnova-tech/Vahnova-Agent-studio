import httpx


class InjectiveClient:
    def __init__(self, base_url: str = "https://sentry.lcd.injective.network") -> None:
        self.base_url = base_url.rstrip("/")

    async def get_wallet_transactions(self, wallet_address: str) -> dict:
        async with httpx.AsyncClient(timeout=20) as client:
            response = await client.get(
                f"{self.base_url}/cosmos/tx/v1beta1/txs",
                params={"events": f"message.sender='{wallet_address}'"},
            )
            response.raise_for_status()
            return response.json()
