# SKILLPROOF AI – STRICT EXISTING DATA PROTECTION

From now on, preserve all existing SkillProof AI data during every future modification.

## 1. EXISTING STUDENT DATA MUST NEVER BE LOST

Preserve all previously stored student data, including:
- Student accounts and profiles
- Uploaded certificates
- Course evidence
- Internship evidence
- Project evidence
- Skill Passport records
- Verified and approved evidence
- Assessment results
- Career Roadmap progress
- Completed skills
- Job applications
- Student learning history

All existing student data must remain exactly as it is unless explicitly requested by the user.

## 2. CERTIFICATE AND EVIDENCE PROTECTION

Existing uploaded certificates and evidence files must never be deleted, replaced or overwritten during UI updates, backend modifications or feature improvements.

When new evidence is uploaded:
- Create a new evidence record.
- Preserve all previous evidence records.
- Keep the original uploaded file.
- Maintain the correct student ID and evidence ID.
- Do not replace old certificates with new uploads.

## 3. DATABASE MIGRATION SAFETY

Before modifying the database:
- Inspect the existing database structure.
- Preserve all existing tables and records.
- Do not drop or recreate existing tables.
- Do not truncate tables.
- Do not reset the database.
- Do not delete student records.
- Do not overwrite existing data with sample data.
- Use safe, backward-compatible migrations when required.
- Preserve existing primary keys and relationships.
- Avoid duplicate records.

## 4. BACKUP AND RECOVERY

Before any database migration or potentially destructive operation:
- Create a verified backup of the existing database.
- Preserve uploaded files and evidence storage.
- Confirm that the backup can be restored.
- Do not proceed with destructive operations without explicit user approval.

## 5. DEVELOPMENT AND TESTING

- Use existing data for testing whenever possible.
- Do not seed dummy data into the production database.
- Do not modify real student records during testing.
- Test changes using a separate development or test environment.
- Verify that existing student evidence remains accessible after every update.

## 6. STRICT CHANGE CONTROL

For every future modification:
1. Inspect the existing implementation.
2. Identify the exact files and database operations involved.
3. Modify only the requested functionality.
4. Preserve all unrelated features and data.
5. Review database changes before applying them.
6. Verify existing student data after implementation.

If a requested modification could delete, overwrite or damage existing data, stop and ask for explicit user approval before proceeding.

## FINAL RULE

Existing SkillProof AI student data must remain permanently preserved during all future modifications.

Never delete, reset, replace or overwrite existing student records, certificates, evidence or learning progress unless explicitly authorized. Otherwise, make only requested changes and leave everything else untouched.
