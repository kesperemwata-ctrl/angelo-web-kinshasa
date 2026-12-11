# Security Specification — ANGELO TECHNOLOGIES

## 1. Data Invariants
1. **Quote Integrity**: Any public quote submission must start with `status == "new"`, `adminNotes == ""`, `estimatedAmountUsd == 0`, and server-enforced `createdAt == request.time`. Visitors cannot read, list, update, or delete quotes.
2. **Contact Message Integrity**: Any public contact message must start with `status == "unread"`, `adminReplyNote == ""`, and server-enforced `createdAt == request.time`. Only verified administrators can read or update messages.
3. **PII Isolation**: Client records (`clients`), quote requests (`quotes`), contact messages (`contact_messages`), and payment intents (`payment_intents`) are never readable by unauthenticated or non-admin users.
4. **Role-Based Access Control (RBAC)**:
   - Only `super_admin` (or bootstrapped owner emails with `email_verified == true`) can manage `admins/{adminId}` records or delete critical records.
   - `super_admin` and `editor` roles can manage `services`, `portfolio_projects`, `site_content`, `media_assets`, `quotes`, `contact_messages`, `clients`, and `payment_intents`.
   - `viewer` admins can inspect admin collections without mutating data.
5. **Published-Only Public Catalogs**: Public `get` and `list` queries on `services`, `portfolio_projects`, `site_content`, and `media_assets` are strictly gated on `resource.data.published == true` or `resource.data.isPublic == true`.
6. **Temporal & Structural Integrity**: All string fields enforce `.size()` bounds; all document IDs match `^[a-zA-Z0-9_\-]+$`; `createdAt` is immutable on update; `request.time` is enforced on `createdAt` and `updatedAt`.
7. **Payment Safety**: Payment intents never self-confirm without external webhook/provider verification; client-side users cannot fabricate `confirmed` payment statuses.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Ghost Field Injection on Quote Create**: Visitor submits quote with `{ ..., isAdmin: true }`. Expected: `PERMISSION_DENIED` (`hasOnly` rejection).
2. **Quote Status Bypass on Create**: Visitor submits quote with `status: "accepted"`. Expected: `PERMISSION_DENIED`.
3. **Quote List Scraping (PII Leak)**: Unauthenticated user calls `getDocs(collection(db, "quotes"))`. Expected: `PERMISSION_DENIED`.
4. **Unverified Email Spoof**: User with `email_verified: false` matching admin email tries to read `clients`. Expected: `PERMISSION_DENIED`.
5. **Self-Privilege Escalation**: Authenticated non-admin user attempts `setDoc(doc(db, "admins", uid), { role: "super_admin" })`. Expected: `PERMISSION_DENIED`.
6. **ID Poisoning**: Attacker creates quote with 300-character ID or slashes/dots. Expected: `PERMISSION_DENIED` (`isValidId`).
7. **Timestamp Forgery**: Visitor submits quote with backdated `createdAt`. Expected: `PERMISSION_DENIED` (`request.time` check).
8. **Payload Exhaustion (Denial of Wallet)**: Visitor submits 50KB description string in `contact_messages`. Expected: `PERMISSION_DENIED` (`.size() <= 3000`).
9. **Unpublished Draft Leak**: Unauthenticated user queries `services` without `where("published", "==", true)`. Expected: `PERMISSION_DENIED` (`allow list: if resource.data.published == true || isAdmin()`).
10. **Viewer Role Mutation**: Admin with `role: "viewer"` tries to update a service document. Expected: `PERMISSION_DENIED`.
11. **Immutable `createdAt` Tampering**: Editor tries to modify `createdAt` when updating a portfolio project. Expected: `PERMISSION_DENIED`.
12. **Unbounded Array Injection**: Editor tries to push 50 items into `techStack` on `portfolio_projects`. Expected: `PERMISSION_DENIED` (`.size() <= 10`).
