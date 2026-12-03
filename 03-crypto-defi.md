# رمزنگاری و DeFi
رمزنگاری: C = v*H + r*G (secp256k1)؛ تعادل با امضای Schnorr روی excess؛ Bulletproofs+ برای بازهٔ [0,2^64)؛ گیرنده با کلید خود پرداخت‌ها را اسکن می‌کند. ریشه: ایدهٔ Maxwell 2015 + mixer به سبک Tornado/Groth16 (طبق DNZN).
DeFi:
- Swap: AMM constant-product، OP_SWAP_ROUTE (تا 4 pool)، OP_SWAP (تسویه در یک قیمت، ضد sandwich)، OP_SWAP_BLIND
- OP_OTC و OP_BID (limit order با watchtower)
- پرداخت stealth
- cBTC: قفل BTC، escrow اقتصادی wstETH >= 1.5x با slash
- cUSD: وام؛ mint در 150% وثیقه، liquidation زیر 130%
- Farm با receipt note
- Gasless (هزینهٔ relayer داخل اثبات)
- بازیابی کامل از یک کلید
مسیر نمونه: burn TAC روی BTC -> mint روی ETH -> swap به cBTC -> وام cUSD -> بازگشت به BTC.
