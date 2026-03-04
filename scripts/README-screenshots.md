# Скриншоты Desktop / Mobile 375 / Mobile 320

1. Установи зависимости (если ещё не ставил):
   ```bash
   npm install
   npx playwright install chromium
   ```

2. В **первом** терминале запусти приложение:
   ```bash
   npm run dev
   ```

3. В **втором** терминале из папки `fit-test` выполни:
   ```bash
   npm run screenshots
   ```

4. Скриншоты появятся в папке **`fit-test/screenshots/`**:
   - `desktop.png` — 1280×720
   - `mobile-375.png` — 375×812
   - `mobile-320.png` — 320×568

Открой папку `screenshots` и пришли сюда эти три файла — так я смогу их увидеть.
