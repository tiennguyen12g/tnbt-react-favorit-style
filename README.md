## Install
```bash
npm install @tnbt/react-favorit-style
```

## Usage

### 1. Import the CSS (Required)

In your main entry file (e.g., `main.tsx`, `App.tsx`, or `index.tsx`), import the styles:

```tsx
// Recommended: Import the styles module (loads CSS automatically)
import "@tnbt/react-favorit-style/styles";

// OR import CSS directly using the styles.css export
import "@tnbt/react-favorit-style/styles.css";
```

### 2. Import Components

```tsx
import { ButtonCommon, StatusModal, ButtonBlur, icons } from "@tnbt/react-favorit-style";

function App() {
  return (
    <div>
      <ButtonCommon>Click me</ButtonCommon>
      <ButtonBlur>Blur Button</ButtonBlur>
    </div>
  );
}
```

### 3. Configure Tailwind CSS (Required)

Your project needs Tailwind CSS v4 configured. Make sure you have:

1. **Install Tailwind CSS v4**:
```bash
npm install tailwindcss@next @tailwindcss/vite
```

2. **Add Tailwind to your Vite config** (`vite.config.ts`):
```ts
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    // ... other plugins
    tailwindcss(),
  ],
});
```

3. **Create a CSS file** (e.g., `src/index.css`) with:
```css
@import "tailwindcss";
```

4. **Fix TypeScript CSS import errors** (if you get CSS import errors):

**Important:** This must be done in YOUR project (the consumer), not in the package.

Even with `"types": ["vite/client"]` in tsconfig.json, TypeScript may still need explicit CSS declarations.

**Solution 1:** Create `src/vite-env.d.ts` in YOUR project root:
```typescript
/// <reference types="vite/client" />

declare module "*.css" {
  const content: string;
  export default content;
}
```

**Solution 2:** Make sure your `tsconfig.json` includes it:
```json
{
  "include": ["src", "src/vite-env.d.ts"],
  "compilerOptions": {
    "types": ["vite/client"]
  }
}
```

**Solution 3:** If still not working, restart TypeScript server:
- VS Code: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"
- Or restart your IDE

**Note:** The package's `vite-env.d.ts` won't help - you need your own in your project.

## Available Components

- **Buttons**: `ButtonCommon`, `ButtonBlur`, `ButtonBorderGradient`, `GradientButton`, `GroupButton`
- **Modals**: `StatusModal`, `ConfirmDelete`, `ConfirmLogout`, `CommonModal`, `AnimatedInfoModal`
- **Forms**: `Input`, `Search`, `Select`, `SelectGray`, `Dropdown`
- **Tables**: `TableCommon`, `TableWithDragColumn`, `TableWithResizeColumn`
- **Icons**: `icons`, `iconSizeClasses`
- **Other**: `Notification`, `Modal`

## Internationalization (i18n)

Components support multiple languages. The i18n system is **completely optional** and **won't conflict** with other i18n libraries (like react-i18next, i18next, etc.) in your project.

**Key Features:**
- ✅ Works without `I18nProvider` (uses English by default)
- ✅ Won't conflict with your existing i18n setup (react-i18next, i18next, etc.)
- ✅ Uses isolated React Context (scoped namespace)
- ✅ Optional - only use if you want to customize component translations

**Important:** If you don't use `I18nProvider`, component text will be in English and **cannot be changed** by your project's i18n system. To translate components, you must use the package's `I18nProvider` with your translations.

### Basic Setup (Optional)

**Components work without I18nProvider** - they'll use English by default:

```tsx
import { ConfirmDelete } from "@tnbt/react-favorit-style";

function App() {
  // Works without I18nProvider - uses English
  return <ConfirmDelete isModalOpen={true} setIsModalOpen={() => {}} content="Delete?" />;
}
```

**To customize translations, wrap with I18nProvider:**

```tsx
import { I18nProvider, ConfirmDelete } from "@tnbt/react-favorit-style";

function App() {
  return (
    <I18nProvider defaultLocale="en">
      <YourApp />
    </I18nProvider>
  );
}
```

**Note:** This won't conflict with your existing i18n setup (react-i18next, etc.) - it uses an isolated context.

### Translating Button Text and Custom Content

**To translate button text or any custom content in your app**, use the `useI18n()` hook and `t()` function:

```tsx
import { I18nProvider, useI18n, GradientButton, ButtonCommon } from "@tnbt/react-favorit-style";

function MyComponent() {
  const { t } = useI18n(); // Get translation function
  
  return (
    <>
      {/* Translate button text */}
      <GradientButton>{t("button.hello")}</GradientButton>
      <ButtonCommon>{t("button.delete")}</ButtonCommon>
      
      {/* Or use your own translation keys */}
      <ButtonCommon>{t("myCustomKey")}</ButtonCommon>
    </>
  );
}

function App() {
  return (
    <I18nProvider defaultLocale="en">
      <MyComponent />
    </I18nProvider>
  );
}
```

**Available common button translation keys:**
- `button.delete` - "Delete" / "Xóa"
- `button.cancel` - "Cancel" / "Hủy"
- `button.save` - "Save" / "Lưu"
- `button.submit` - "Submit" / "Gửi"
- `button.edit` - "Edit" / "Chỉnh sửa"
- `button.close` - "Close" / "Đóng"
- `button.confirm` - "Confirm" / "Xác nhận"
- `button.back` - "Back" / "Quay lại"
- `button.next` - "Next" / "Tiếp theo"
- `button.hello` - "Hello World" / "Xin chào"

### Translating Dynamic Content (with Parameters)

**For dynamic content like "Delete 5 orders"**, use `contentKey` and `contentParams` props:

```tsx
import { ConfirmDelete, I18nProvider } from "@tnbt/react-favorit-style";

function App() {
  return (
    <I18nProvider defaultLocale="en">
      {/* ✅ CORRECT - Uses translation with dynamic count */}
      <ConfirmDelete 
        isModalOpen={true}
        setIsModalOpen={() => {}}
        contentKey="content.deleteOrders"
        contentParams={{ count: 5 }}
      />
      {/* Result: "Delete 5 orders" (EN) or "Xóa 5 đơn hàng" (VI) */}
      
      {/* ❌ WRONG - Hardcoded, won't translate */}
      <ConfirmDelete 
        isModalOpen={true}
        setIsModalOpen={() => {}}
        content="Delete 5 orders"
      />
    </I18nProvider>
  );
}
```

**How it works:**
1. Add translation with `{{paramName}}` placeholder:
   ```tsx
   // In your translations
   "content.deleteOrders": "Delete {{count}} orders"
   "content.deleteOrders": "Xóa {{count}} đơn hàng" // Vietnamese
   ```

2. Use `contentKey` prop with `contentParams`:
   ```tsx
   <ConfirmDelete 
     contentKey="content.deleteOrders"
     contentParams={{ count: 5 }}
   />
   ```

**All modal components support this pattern:**
- `ConfirmDelete`: `contentKey`, `contentParams`
- `ConfirmLogout`: `descriptionKey`, `remindContentKey`
- `ConfirmResetSettings`: `titleKey`, `affectedItemsKeys` (array)
- `StatusModal`: `contentKey`, `contentParams`
- `CommonModal`: `contentKey`, `contentParams`, `titleKey`
- `AnimatedInfoModal`: `titleKey`, `descriptionKey`, `bulletPointsKeys` (array)

### Using Custom Translations

```tsx
import { I18nProvider, ConfirmDelete } from "@tnbt/react-favorit-style";
import type { Translations } from "@tnbt/react-favorit-style";

// Define your translations
const vietnameseTranslations: Translations = {
  "confirmDelete.title": "Xóa",
  "confirmDelete.areYouSure": "Bạn có chắc chắn?",
  "confirmDelete.warning": "Cảnh báo:",
  "confirmDelete.warningMessage": "Hành động này không thể hoàn tác. Điều này sẽ xóa vĩnh viễn.",
  "confirmDelete.cancel": "Hủy",
  "confirmDelete.delete": "Xóa",
};

function App() {
  return (
    <I18nProvider 
      defaultLocale="vi" 
      translations={{ vi: vietnameseTranslations }}
    >
      <YourApp />
    </I18nProvider>
  );
}
```

### Switching Languages Dynamically

```tsx
import { I18nProvider, useI18n, ConfirmDelete } from "@tnbt/react-favorit-style";

function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  
  return (
    <select value={locale} onChange={(e) => setLocale(e.target.value)}>
      <option value="en">English</option>
      <option value="vi">Tiếng Việt</option>
    </select>
  );
}

function App() {
  return (
    <I18nProvider defaultLocale="en">
      <LanguageSwitcher />
      <YourComponents />
    </I18nProvider>
  );
}
```

### Adding Translations at Runtime

```tsx
import { useI18n } from "@tnbt/react-favorit-style";
import type { Translations } from "@tnbt/react-favorit-style";

function MyComponent() {
  const { addTranslations } = useI18n();
  
  useEffect(() => {
    // Load translations from API or file
    const customTranslations: Translations = {
      "confirmDelete.title": "Custom Delete",
      // ... more translations
    };
    addTranslations("en", customTranslations);
  }, []);
  
  return <div>...</div>;
}
```
