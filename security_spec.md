# Security Specification — Manual Definitivo de Pesca

## 1. Data Invariants
1. **Master Gate**: Every document inside `chapterProgress`, `examAttempts`, and `studioDrafts` belongs strictly to `/users/{userId}` and requires `exists(/databases/$(database)/documents/users/$(userId))`.
2. **PII Isolation**: `/users/{userId}` stores private email and display name and can only be read (`get`) or mutated by its verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`). Blanket `list` on `/users` is denied.
3. **Immutable History**: `examAttempts` records cannot be updated once created (`allow update: if false`). `createdAt` and `userId`/`uid` are immutable on all collections.
4. **Temporal Integrity**: `createdAt == request.time` on creation; `updatedAt == request.time` on creation and updates.
5. **Bounded Arrays & Strings**: `checklistSteps` is capped at `<= 10` string entries; every string has explicit `.size()` boundaries; all document IDs match `^[a-zA-Z0-9_\-]+$` and `<= 128`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated profile read**: `GET /users/alice` without auth.
2. **Cross-user PII read**: Authenticated `bob` requesting `GET /users/alice`.
3. **Blanket user directory scrape**: Authenticated `bob` requesting `LIST /users`.
4. **Unverified email write**: `alice` with `email_verified: false` creating `/users/alice`.
5. **Identity spoofing**: `bob` writing `/users/bob/chapterProgress/cap-01` with `userId: "alice"`.
6. **Shadow/Ghost field injection**: `alice` creating `/users/alice` with extra field `isAdmin: true`.
7. **ID poisoning**: `alice` creating `/users/alice/chapterProgress/../../evil` or 200-char ID.
8. **Orphaned subcollection write**: `alice` creating `/users/alice/examAttempts/att1` before `/users/alice` exists.
9. **Score tampering (Terminal State violation)**: `alice` updating `/users/alice/examAttempts/att1` to change `score` from `4` to `10`.
10. **Client-forged timestamp**: `alice` creating `/users/alice/chapterProgress/cap-01` with `createdAt` != `request.time`.
11. **Array flooding / Denial of Wallet**: `alice` updating `checklistSteps` with 15 entries (`size() > 10`).
12. **Value poisoning**: `alice` updating `displayName` to a 500-char string or boolean `true`.
