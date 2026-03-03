# Claude Themes Studio (Chrome Extension)

Claude.ai için tema özelleştirme uzantısı.

## Özellikler
- GPTThemes tarzı pembe, sekmeli (Color / Font / Layout) kontrol paneli
- Hazır tema presetleri (Rose Candy, Neon Blush, Cyber Pop)
- Renk paleti özelleştirme
- Mesaj balonu renkleri
- Köşe yarıçapı ve yazı tipi ayarı
- Ek `custom CSS` desteği
- Ayarları `chrome.storage.sync` ile senkron tutma

## Kurulum (Developer Mode)
1. `chrome://extensions` aç.
2. Sağ üstten **Developer mode** aç.
3. **Load unpacked** ile bu klasörü seç.
4. `https://claude.ai` sayfasını yenile.

## Chrome Web Store için notlar
- `manifest_version: 3` kullanır.
- Sadece `https://claude.ai/*` üzerinde çalışır.
- Kullanıcı verisi toplamaz; harici API çağrısı yoktur.

## Dosya yapısı
- `manifest.json`: Uzantı tanımı
- `content.js`: Claude sayfasına tema CSS enjeksiyonu
- `popup.*`: Hızlı ayar paneli
- `options.*`: Gelişmiş ayarlar sayfası
- `defaults.js`: Tema presetleri ve varsayılan ayarlar


## Not
- Bu repoda PR araç uyumluluğu için binary icon dosyaları kaldırıldı.
- Chrome Web Store yayını öncesi `icons/` altına 16/32/48/128 PNG ikonlarını ekleyip `manifest.json` içindeki `icons` alanını tekrar tanımlayabilirsin.
