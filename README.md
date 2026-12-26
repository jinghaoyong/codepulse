# Smart Inventory — deemor tech solution

Replacement for CodePulse on the existing `master` branch. Old code remains in Git history and legacy data is not deleted. React + Vite, Firebase Auth + Firestore, Vercel. No standalone API.

## Run / test

```sh
npm ci
npm test
npm run dev
npm run build
```

**Interactive demo:** The public link opens directly as Branch staff with no real account required. Open the sidebar to switch roles. If logged out from the demo, tap Sign in to demo to re-enter without credentials. An optional desktop phone preview is available at `/?mobile-preview=375x667`. The fictional data is stored in this browser only; users can switch roles, add/edit/archive records, submit transaction evidence, approve stocktakes and export CSV. Do not enter real business data into browser demo mode.

**Connected workspace:** sign in by verified email/password or Google; create your own workspace as its admin or join by invitation. Each workspace has an independent branch, item, balance and transaction ledger. Load fictional demo data if the workspace is empty. Admin assigns manager (read-only) or staff (one branch) to an email address and shares the workspace invite. Disabling membership blocks cloud access; users cannot self-assign admin roles within another workspace. Firebase Auth identities are managed by Firebase Console, not deleted by workspace CRUD.

## Configuration

Reuse Firebase project `zenapp-1d503`. The public Firebase web config in Vercel is FIREBASE_API_KEY, FIREBASE_AUTH_DOMAIN, FIREBASE_PROJECT_ID, FIREBASE_STORAGE_BUCKET, FIREBASE_MESSAGING_SENDER_ID, FIREBASE_APP_ID. Never place admin credentials in frontend variables. Email/Password and Google providers are enabled; login domain `demo-smart-inventory.vercel.app` is authorized. Email verification is required before workspace access, not 2FA.

The inventory permission rules were published to Firestore; they scope new data to `inventoryWorkspaces/{ownerUid}`. The existing legacy rules were open and are deliberately preserved **only outside this new namespace** to avoid breaking other apps. Existing legacy data remains publicly accessible; review and lock down old collections separately. The new inventory workspace does not grant unauthenticated access. FIREBASE_INVENTORY_ENABLED governs cloud mode.

## Data and integrity

- Branch/item/member CRUD uses archive/disable instead of hard deletion. Inventory masters are configurable. No legacy data deletion.
- Immutable movement per item with shared submission ID, quantity, before/after balance, branch, actor and timestamps. Firestore transactions atomically write movement and new balance with no negative quantities and deterministic, idempotent IDs. A three-line cap limits Rules document accesses.
- On Spark, the Firebase Console reports that Cloud Storage requires Blaze. For this small demo, private compressed JPEG evidence (up to 180 KiB) is stored as Firestore Bytes in separate immutable evidence documents and loaded on demand. Rules require a linked evidence document for stock in/out and physical count. Failed posting may leave an orphan photo; production cleanup and retention should be agreed. Move full-size real production images to Cloud Storage after agreement on billing and scale.
- Stocktake stores physical count and expected balance; owner approval posts a linked adjustment atomically. Stale counts require rejection/recount. Posted ledger history is not editable. Transfers, costing, accounting integrations and offline submission are excluded.
- CSV period summary includes opening setup movements in adjustments/setup; use recorded dates, not fiscal valuation.

## Pre-release review

These are prototype security rules. Review and emulate all role/branch cases before broadly sharing cloud access or storing business data. Verify workspace creation, verification email, invitation, disabled membership, branch-only visibility, read-only manager, photo proof and authorization, rejection of direct balance edits, concurrency, retry/idempotency and approval. The public browser-only fictional demo is separate from connected data. No standalone API is needed for the demonstration; production needs storage and permissions review, monitoring, quotas, backup/retention strategy and client-specific acceptance testing.
