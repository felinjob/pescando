# Security Summary

A full security review of the **Aprendendo a Pescar** application (Firebase Firestore rules, client-side React/TypeScript source, HTML entry point, and npm dependencies) was completed before finalizing the MVP.

### Findings Resolved

| Severity | Area | Issue Identified | Resolution Applied |
| :--- | :--- | :--- | :--- |
| Low | `firestore.rules` | Leftover `/users/{userId}/studioDrafts/{draftId}` match block and `isValidStudioDraft` validator remained in the ruleset after the AI Studio tab was removed from the app, leaving an unused writable collection path for authenticated users. | Removed the `isValidStudioDraft` helper and the entire `studioDrafts` match block from `firestore.rules`, and redeployed the hardened ruleset to Firebase so any write to that path now hits the explicit default-deny rule. |

### Safeguards Verified

- **Strict Owner-Only Data Access & Verified Identity**: All user progress (`/users/{userId}/progress/{docId}`), user profiles (`/users/{userId}`), and final exam attempts (`/users/{userId}/examAttempts/{attemptId}`) require an authenticated Google account with a verified email (`request.auth.token.email_verified == true`) and exact UID ownership (`request.auth.uid == userId`).
- **Schema Whitelists & Tamper Resistance**: Every writable Firestore document validates exact field allowlists (`hasAll` / `hasOnly`), data types, bounded lengths, and server timestamp checks (`request.time`). Immutable fields (`uid`, `createdAt`) cannot be altered on update, and `examAttempts` are strictly append-only (`update` and `delete` denied).
- **Safe Client Rendering & Links**: Zero instances of `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or unescaped HTML injection across `src/`. External links open with `rel="noopener noreferrer"`.
- **No Exposed Secrets**: Firebase web config contains only standard public client identifiers protected by server-enforced Firestore Security Rules; no private API keys or credentials exist in client code or repository files.
- **Dependency Audit**: `bun audit` reported zero vulnerabilities in direct browser runtime code; the 3 transitive advisories belong strictly to Node-only gRPC compatibility and dev/build tooling (`eslint`/`vite-plugin-pwa`) unreachable from untrusted browser input.

## PoC Verification

### Verification: Removed `studioDrafts` Collection Path Blocked by Default Deny

1. **Before Hardening**: An authenticated user with a verified email could send a direct Firestore client `setDoc` request to `/users/<their-uid>/studioDrafts/arbitrary-id` containing `{ prompt, style, createdAt, updatedAt }` even though the feature had been removed from the UI.
2. **After Hardening**: In `/firestore.rules`, the `studioDrafts` rule block was deleted and deployed via Firebase rules deployment. Any read or write attempt against `/users/<uid>/studioDrafts/<docId>` no longer matches any `allow` rule under `/users/{userId}` and falls through to the catch-all rule:
   ```
   match /{document=**} {
     allow read, write: if false;
   }
   ```
3. **Result**: Direct client reads and writes to `studioDrafts` are rejected with `PERMISSION_DENIED` by Firestore, closing the unused storage surface while preserving normal read/write flows for `profile`, `progress`, and `examAttempts`.
