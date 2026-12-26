# Smart Inventory — deemor tech solution

Replacement for CodePulse on the existing `master` branch. The old code is retained in Git history. No standalone API, no legacy-data deletion: React + Vite, Firebase Auth/Firestore/Cloud Storage, deployed by Vercel.

## Run / test

```sh
npm ci
npm test
npm run dev
npm run build
```

**Interactive demo:** click Try Admin Dashboard or Try Branch Staff. All demo data is fictional, stored only in this browser. Use the role selector to review admin, read-only account manager, and branch staff. The demo supports real local CRUD, photographed or clearly labeled sample evidence, up to three item lines per movement, stocktake approval, CSV and reset. Local mode does not send any data to Firebase; do not enter actual business data in it.

## Connected Firebase workspace (requires activation)

The app is configured to reuse the CodePulse Firebase project `zenapp-1d503`. In Vercel, the existing `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID` are public Firebase Web SDK config. Never place Firebase Admin credentials in frontend code or Vercel build variables. `FIREBASE_INVENTORY_ENABLED` defaults to false as a safety gate.

1. Open the existing Firebase Console project. Enable Email/Password sign-in; add the new Vercel domain to Authentication > Settings > Authorized domains. Verification email is required once before workspace entry, not 2FA.
2. Inspect current Firestore and Storage Rules first. New data is isolated in `inventoryWorkspaces/{ownerUid}` and `inventoryEvidence/{ownerUid}/...`. The included rules are **prototype rules for the inventory app**, not a safe blind replacement for unknown existing CodePulse rules. Merge the new matches and helpers with legacy rules only after verifying no broad wildcard grants access to inventory paths. Do not delete or expose legacy data. Verify Firebase Storage is enabled and the storage bucket has the required authorized-origin CORS for SDK `getBlob`; allow Firebase Storage rules to read Firestore membership when prompted by the console.
3. Validate rules in the Firebase Emulator Suite or Rules Playground using unauthenticated, verified owner, verified invited staff, invited manager, disabled user and unrelated user. Confirm owner creates workspace, staff cannot read other branches, manager cannot write, a direct balance edit or fabricated adjustment without linked movement fails, retry does not duplicate, negative balance fails; evidence only writes to the current user's assigned branch, no client overwrite/delete. Before enabling cloud access, publish the reviewed rules for the existing project.
4. Set `FIREBASE_INVENTORY_ENABLED=true` in Vercel, redeploy. Verify login, account verification, new workspace, sample seeding, invitation, stock in/out with photo, approval, exports and branch permission using separate accounts. Do not share cloud access before these checks pass.
5. Each verified account can create its own workspace (owner is the admin). From Team Members, admin adds verified email roles and assigned branch, then shares the invite link. The invited person creates/signs into their Firebase Auth account, verifies their email and joins with the code/link. Disabling membership immediately blocks subsequent Firestore and Storage requests. Firebase Auth user deletion/disable requires Admin SDK or Console; this app disables workspace membership instead. No user can self-assign an admin role in someone else's workspace.

## Data and integrity

- Branch, item, and member masters are CRUD with safe archive/disable, not hard deletion. Company and item names can be configured. All existing CodePulse data stays untouched.
- Immutable movement per item, with a shared submission ID, amount, before/after balance, branch, actor and timestamp. In/out and balance writes use Firestore transactions; no partial line posting or negative quantities. Deterministic IDs make retries idempotent. Three-item cap limits Firestore rules access calls. The UI uploads the compressed JPEG first; store only the private Storage object path; photo upload failure does not post stock. Failed posting may leave an orphan photo to review/clean up via admin tools. Firestore Rules cannot prove a Storage object exists, so for production where evidence integrity must be guaranteed even against malicious clients, add a trusted Firebase Cloud Function to validate upload and post movement. No separate API is needed for proposal demo.
- Stocktake stores physical count and expected stock; admin approval posts linked adjustment atomically. Stale balances require rejection and recount. Posted ledger is not editable. For a proper warehouse transfer, implement a linked IN/OUT transaction later (currently excluded).
- CSV period summary includes opening setup movements in an explicitly marked adjustments/setup column. Use recorded movement date, not fiscal valuation; no costing or accounting entries.

## Pre-release review / limitations

Rules are prototype: default deny, schema/role validation, no client movement deletion, getAfter linked balance/ledger updates, stocktake approval linkage, workspace scope. Review, compile and emulate all role/branch cases before broad sharing. Existing legacy rules were not inspected or deployed without authenticated Firebase console access. Auth and live cloud persistence require the activation steps above. Demo is intentionally isolated from live data. Firebase client auth cannot provision/delete other Auth identities securely; invitations + user signup + membership disable avoid privileged API credentials. The app uses `getBlob` for authorized evidence instead of storing public download URLs. Firebase SDK web config does not grant admin permissions.
