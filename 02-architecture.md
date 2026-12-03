# معماری سه‌لایه
1. متاپروتکل بیتکوین: جفت commit/reveal با Taproot script leaf؛ payload در witness؛ indexer اعتبارسنجی می‌کند (مدل اعتماد Ordinals/Runes).
2. Confidential pool روی اتریوم: قرارداد immutable بدون owner/pause؛ درخت‌های Merkle برای note/lock/loan؛ batch تا 256 عملیات با یک اثبات SP1.
3. Reflection (پل):
 - BTC->ETH: BitcoinLightRelay (اثبات کار کامل)، guest در SP1 بلوک‌ها و envelopeها را دوباره اعتبارسنجی می‌کند؛ عمق 24 بلوک.
 - ETH->BTC: guest دوم روی sp1-helios state نهایی pool را ثابت می‌کند.
 - فراخوانی بین‌زنجیره‌ای: T_BTC_CALL و EthCallOutbox.
 - ریسک: reorg عمیق‌تر از 24 بلوک reflection را متوقف می‌کند.
