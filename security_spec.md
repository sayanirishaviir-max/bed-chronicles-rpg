# Security Specification — B.Ed. Chronicles Admin & Student Portals

## Data Invariants
1. Only a verified bootstrapped admin (`sayanirishaviir@gmail.com` with `email_verified == true`) or a UID present in `/admins/{uid}` may write to `/settings/{settingId}`, `/questions/{questionId}`, `/notices/{noticeId}`, or `/admins/{uid}`.
2. Public read access is restricted strictly to non-PII curriculum content: `/settings/global`, `/questions/{questionId}`, and `/notices/{noticeId}`.
3. `/studentResults/{uid}` contains no email, phone, or address PII. Single-document `get` and collection `list` are restricted to the owning student (`uid == request.auth.uid`) or an authorized admin.
4. All document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and every string and list field enforces strict type and length limits.
5. `createdAt` is immutable on updates and strictly validated against `request.time`; `updatedAt` is strictly validated against `request.time`.

## Adversarial ("Dirty Dozen") Payloads Rejected
1. Non-admin writing to `/settings/global` -> `PERMISSION_DENIED`.
2. Non-admin creating/editing/deleting `/questions/{id}` -> `PERMISSION_DENIED`.
3. Non-admin creating/editing/deleting `/notices/{id}` -> `PERMISSION_DENIED`.
4. Unverified email spoofing `sayanirishaviir@gmail.com` (`email_verified: false`) -> `PERMISSION_DENIED`.
5. Shadow field injection (`isAdmin: true`, `extraField: 1`) on `studentResults`, `questions`, `notices`, or `settings` -> `PERMISSION_DENIED`.
6. Student spoofing another student's `uid` in `/studentResults/{otherUid}` -> `PERMISSION_DENIED`.
7. Student reading another student's `/studentResults/{otherUid}` or listing all student records -> `PERMISSION_DENIED`.
8. Oversized string payload (`questionBn` > 500 chars or ID > 128 chars) -> `PERMISSION_DENIED`.
9. Invalid `optionsBn` array length (not 4) or non-string first item -> `PERMISSION_DENIED`.
10. Out-of-range numeric values (`passRatioPct: 500`, `totalMarks: 99999`, `semester: 9`) -> `PERMISSION_DENIED`.
11. Mutating immutable `createdAt` on a notice or `uid` on a student result -> `PERMISSION_DENIED`.
12. Fake client timestamp (`updatedAt != request.time`) -> `PERMISSION_DENIED`.
