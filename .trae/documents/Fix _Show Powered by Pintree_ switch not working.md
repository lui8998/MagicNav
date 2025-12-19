## Issue
The "Show Powered by Pintree" switch is not working because the `showPoweredBy` setting is never created in the database.

## Root Cause
1. The `showPoweredBy` setting is added to the admin page state with a default value
2. But it's not included in the `defaultSettings` array in `/src/lib/defaultSettings.ts`
3. When settings are initialized, only settings from `defaultSettings` are created in the database
4. The API's POST endpoint only updates existing settings, not creates new ones
5. When `useSettings` hook fetches settings, it never gets `showPoweredBy` because it doesn't exist in the database

## Fix Plan

### 1. Add `showPoweredBy` to defaultSettings
**File**: `/src/lib/defaultSettings.ts`
- Add `showPoweredBy` to the `defaultSettings` array with appropriate type and default value
- Set `type: "boolean"` and `value: "true"`
- Add it to the `basic` group

### 2. Update API POST endpoint to create new settings
**File**: `/src/app/api/settings/route.ts`
- Modify the POST endpoint to create new settings if they don't exist
- Change from `prisma.siteSetting.update()` to `prisma.siteSetting.upsert()`
- This ensures settings are created if they don't exist in the database

### 3. Update admin page to handle missing setting
**File**: `/src/app/admin/settings/basic/page.tsx`
- Update the loading logic to handle missing `showPoweredBy` setting
- Ensure the setting is properly initialized when fetched from the API

### 4. Verify footer component works correctly
**File**: `/src/components/website/footer.tsx`
- Ensure the component correctly handles the `showPoweredBy` setting
- Verify the conditional rendering works as expected

## Expected Result
After implementing these changes:
1. The `showPoweredBy` setting will be created in the database when settings are initialized
2. The switch will properly save its state to the database
3. The footer will display "Powered by Pintree" when the switch is enabled
4. The footer will hide "Powered by Pintree" when the switch is disabled