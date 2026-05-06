# Security Specification - SpendWise

## Data Invariants
1. An expense must belong to a valid authenticated user (`userId`).
2. The `amount` must be a positive number.
3. The `categoryId` must be one of the pre-defined categories.
4. Users can only read, update, or delete their own expenses.
5. Users cannot modify the `userId` or `createdAt` fields once created.

## The Dirty Dozen Payloads (Target: /expenses/{id})

1. **Identity Spoofing**: `create` with `userId` of another user.
2. **Schema Poisoning**: `create` with `amount` as a string.
3. **Shadow Fields**: `create` with an extra `isVerified: true` hidden field.
4. **Id Poisoning**: `create` with a document ID that is a 1MB string of junk.
5. **PII Leak**: `list` query without a `where` clause (attempting to scrape all users' expenses).
6. **Immutability Breach**: `update` attempting to change the `userId`.
7. **Temporal Fraud**: `create` with a future `createdAt` timestamp from client.
8. **Value Poisoning**: `update` setting `amount` to a negative value.
9. **Action Shortcutting**: `update` changing a field that shouldn't be changed.
10. **Unauthenticated Access**: `get` expense while logged out.
11. **Resource Exhaustion**: `create` with a 1MB `note` string.
12. **Orphaned Writes**: `update` missing required fields if using full object update.

## Test Runner (Conceptual)
`firestore.rules.test.ts` would verify that all above payloads return `PERMISSION_DENIED`.
