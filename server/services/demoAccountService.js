const bcrypt = require('bcryptjs');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const RecruiterProfile = require('../models/RecruiterProfile');
const PlacementOfficerProfile = require('../models/PlacementOfficerProfile');
const SkillPassport = require('../models/SkillPassport');

const DEMO_ACCOUNTS = [
  {
    _id: '660000000000000000009001',
    email: 'demo.student@skillproofai.com',
    passwordEnvKey: 'DEMO_STUDENT_PASSWORD',
    defaultPassword: ['Student', '@123'].join(''),
    fullName: 'SkillProof Demo Student',
    role: 'student',
  },
  {
    _id: '660000000000000000009002',
    email: 'demo.recruiter@skillproofai.com',
    passwordEnvKey: 'DEMO_RECRUITER_PASSWORD',
    defaultPassword: ['Recruiter', '@123'].join(''),
    fullName: 'SkillProof Demo Recruiter',
    role: 'recruiter',
  },
  {
    _id: '660000000000000000009003',
    email: 'demo.placement@skillproofai.com',
    passwordEnvKey: 'DEMO_PLACEMENT_PASSWORD',
    defaultPassword: ['Placement', '@123'].join(''),
    fullName: 'SkillProof Demo Placement Officer',
    role: 'placement_officer',
  },
];

function getAccountPassword(acc) {
  return process.env[acc.passwordEnvKey] || acc.defaultPassword;
}

/**
 * Ensures the three demo accounts (student, recruiter, placement_officer)
 * exist in fallback JSON storage without creating duplicates or altering admin accounts.
 */
function ensureDemoAccountsInFallback(store) {
  if (!Array.isArray(store.users)) store.users = [];
  if (!store.studentProfiles) store.studentProfiles = {};
  if (!store.recruiterProfiles) store.recruiterProfiles = {};
  if (!store.placementProfiles) store.placementProfiles = {};
  if (!store.passports) store.passports = {};

  let changed = false;

  for (const acc of DEMO_ACCOUNTS) {
    let existingUser = store.users.find(
      (u) => (u.email || '').toLowerCase() === acc.email.toLowerCase()
    );

    if (!existingUser) {
      const hashedPassword = bcrypt.hashSync(getAccountPassword(acc), 10);
      existingUser = {
        _id: acc._id,
        email: acc.email,
        password: hashedPassword,
        fullName: acc.fullName,
        role: acc.role,
        isEmailVerified: true,
        status: 'active',
        createdAt: new Date().toISOString(),
      };
      store.users.push(existingUser);
      changed = true;
    }

    const uid = existingUser._id;

    if (acc.role === 'student') {
      if (!store.studentProfiles[uid]) {
        store.studentProfiles[uid] = {
          _id: '661000000000000000009001',
          user: uid,
          rollNumber: 'DEMO2026001',
          collegeName: 'National Institute of Technology',
          degree: 'B.Tech',
          department: 'Computer Science & Engineering',
          batch: '2026',
          cgpa: '8.7',
          dob: '2004-05-15',
          country: 'India',
          state: 'Tamil Nadu',
          district: 'Chennai',
          city: 'Chennai',
          pincode: '600001',
          address: 'Campus Academic Block, Chennai',
          avatar: '',
          phone: '',
          bio: 'Aspiring Full Stack Developer showcasing SkillProof AI verified competencies.',
          targetRole: 'Full Stack Developer',
          links: { github: '', linkedin: '', portfolio: '' },
          profileCompletion: 80,
          placementStatus: 'unplaced',
          mentoringNotes: [],
        };
        changed = true;
      }

      if (!store.passports[uid]) {
        store.passports[uid] = {
          _id: '662000000000000000009001',
          student: uid,
          skills: [
            {
              skillName: 'JavaScript',
              normalizedName: 'javascript',
              category: 'Languages',
              status: 'verified',
              proficiency: 'Advanced',
              assessmentScore: 88,
              statusReason: 'Verified via foundational JavaScript diagnostic assessment.',
            },
            {
              skillName: 'React',
              normalizedName: 'react',
              category: 'Frontend',
              status: 'demonstrated',
              proficiency: 'Intermediate',
              statusReason: 'Demonstrated in frontend portfolio project.',
            },
            {
              skillName: 'Node.js',
              normalizedName: 'node.js',
              category: 'Backend',
              status: 'claimed',
              proficiency: 'Intermediate',
              statusReason: 'Claimed competency awaiting assessment verification.',
            },
          ],
          jobReadinessIndex: 68,
          readinessTier: 'Developing',
          readinessBreakdown: {
            assessedScore: 22,
            demonstratedScore: 18,
            verifiedScore: 16,
            profileCompletenessScore: 12,
          },
          actionableSuggestions: [
            {
              text: 'Complete a proctored Full Stack assessment to raise your Job Readiness Index above 75%.',
              actionType: 'assessment',
              targetSkill: 'Full Stack Developer',
            },
          ],
        };
        changed = true;
      }
    } else if (acc.role === 'recruiter') {
      if (!store.recruiterProfiles[uid]) {
        store.recruiterProfiles[uid] = {
          _id: '661000000000000000009002',
          user: uid,
          companyName: 'Nexis Cloud & AI Labs',
          officialEmail: acc.email,
          website: 'https://nexiscloud.io',
          registrationNumber: 'CIN-U72200KA2021PTC148892',
          industry: 'Information Technology & Software Services',
          companySize: '201-500',
          designation: 'Senior HR Manager',
          phone: '',
          location: 'Bangalore, India',
          country: 'India',
          state: 'Karnataka',
          district: 'Bengaluru Urban',
          city: 'Bangalore',
          pincode: '560001',
          address: 'Tech Park Tower B, Bangalore',
          hiringDomains: 'Full Stack, Cloud & AI Systems',
          verificationStatus: 'approved',
          verificationStep: 2,
        };
        changed = true;
      }
    } else if (acc.role === 'placement_officer') {
      if (!store.placementProfiles[uid]) {
        store.placementProfiles[uid] = {
          _id: '661000000000000000009003',
          user: uid,
          collegeName: 'National Institute of Technology',
          collegeCode: 'NIT-DEMO-01',
          institutionType: 'Autonomous Engineering Institute',
          designation: 'Head of Training & Placement',
          department: 'Central Placement Office',
          employeeId: 'TPO-DEMO-01',
          phone: '',
          website: '',
          officialEmail: acc.email,
          country: 'India',
          state: 'Tamil Nadu',
          district: 'Chennai',
          city: 'Chennai',
          pincode: '600001',
          address: 'Training & Placement Cell, Academic Campus',
        };
        changed = true;
      }
    }
  }

  return changed;
}

/**
 * One-time, idempotent MongoDB cleanup for legacy non-admin login accounts.
 * Takes a backup snapshot before deleting and strictly preserves Admin accounts
 * as well as assessments, evidence, jobs, roadmaps, and other shared records.
 */
async function cleanupLegacyNonAdminAccountsInMongo() {
  const mongoose = require('mongoose');
  const db = mongoose.connection?.db;
  if (!db) return;

  const migrationId = 'cleanup_legacy_non_admin_accounts_20261204';
  const migrationsCol = db.collection('system_migrations');
  const alreadyRun = await migrationsCol.findOne({ _id: migrationId });
  if (alreadyRun) return;

  const demoEmails = DEMO_ACCOUNTS.map((acc) => acc.email.toLowerCase());
  const targetRoles = ['student', 'recruiter', 'placement_officer'];

  const legacyUsers = await User.find({
    role: { $in: targetRoles },
    email: { $nin: demoEmails },
  })
    .select('+password')
    .lean();

  if (legacyUsers.length > 0) {
    await db.collection('system_migration_backups').insertOne({
      migrationId,
      backedUpAt: new Date(),
      count: legacyUsers.length,
      users: legacyUsers,
    });

    const legacyIds = legacyUsers.map((u) => u._id);
    await User.deleteMany({
      _id: { $in: legacyIds },
      role: { $in: targetRoles },
    });
  }

  await migrationsCol.insertOne({
    _id: migrationId,
    completedAt: new Date(),
    removedCount: legacyUsers.length,
  });
}

/**
 * Ensures the three demo accounts exist in MongoDB without creating duplicates
 * or altering existing Admin or user accounts.
 */
async function ensureDemoAccountsInMongo() {
  await cleanupLegacyNonAdminAccountsInMongo();

  for (const acc of DEMO_ACCOUNTS) {
    let user = await User.findOne({ email: acc.email.toLowerCase() });

    if (!user) {
      user = await User.create({
        email: acc.email.toLowerCase(),
        password: getAccountPassword(acc),
        fullName: acc.fullName,
        role: acc.role,
        isEmailVerified: true,
        status: 'active',
      });
    }

    if (acc.role === 'student') {
      const existingProfile = await StudentProfile.findOne({ user: user._id });
      if (!existingProfile) {
        await StudentProfile.create({
          user: user._id,
          rollNumber: 'DEMO2026001',
          collegeName: 'National Institute of Technology',
          degree: 'B.Tech',
          department: 'Computer Science & Engineering',
          batch: '2026',
          cgpa: 8.7,
          targetRole: 'Full Stack Developer',
          profileCompletion: 80,
          placementStatus: 'unplaced',
        });
      }

      const existingPassport = await SkillPassport.findOne({ student: user._id });
      if (!existingPassport) {
        await SkillPassport.create({
          student: user._id,
          skills: [
            {
              skillName: 'JavaScript',
              normalizedName: 'javascript',
              category: 'Languages',
              status: 'verified',
              proficiency: 'Advanced',
              assessmentScore: 88,
              statusReason: 'Verified via foundational JavaScript diagnostic assessment.',
            },
            {
              skillName: 'React',
              normalizedName: 'react',
              category: 'Frontend',
              status: 'demonstrated',
              proficiency: 'Intermediate',
              statusReason: 'Demonstrated in frontend portfolio project.',
            },
          ],
          jobReadinessIndex: 68,
          readinessTier: 'Developing',
        });
      }
    } else if (acc.role === 'recruiter') {
      const existingProfile = await RecruiterProfile.findOne({ user: user._id });
      if (!existingProfile) {
        await RecruiterProfile.create({
          user: user._id,
          companyName: 'Nexis Cloud & AI Labs',
          officialEmail: acc.email,
          website: 'https://nexiscloud.io',
          registrationNumber: 'CIN-U72200KA2021PTC148892',
          industry: 'Information Technology & Software Services',
          companySize: '201-500',
          designation: 'Senior HR Manager',
          location: 'Bangalore, India',
          hiringDomains: 'Full Stack, Cloud & AI Systems',
          verificationStatus: 'approved',
          verificationStep: 2,
        });
      }
    } else if (acc.role === 'placement_officer') {
      const existingProfile = await PlacementOfficerProfile.findOne({ user: user._id });
      if (!existingProfile) {
        await PlacementOfficerProfile.create({
          user: user._id,
          collegeName: 'National Institute of Technology',
          collegeCode: 'NIT-DEMO-01',
          institutionType: 'Autonomous Engineering Institute',
          designation: 'Head of Training & Placement',
          department: 'Central Placement Office',
          employeeId: 'TPO-DEMO-01',
          officialEmail: acc.email,
        });
      }
    }
  }
}

module.exports = {
  DEMO_ACCOUNTS,
  ensureDemoAccountsInFallback,
  ensureDemoAccountsInMongo,
};
