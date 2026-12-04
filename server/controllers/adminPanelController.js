const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const RecruiterProfile = require('../models/RecruiterProfile');
const PlacementOfficerProfile = require('../models/PlacementOfficerProfile');
const SkillPassport = require('../models/SkillPassport');
const Evidence = require('../models/Evidence');
const Assessment = require('../models/Assessment');
const AssessmentAttempt = require('../models/AssessmentAttempt');
const Roadmap = require('../models/Roadmap');
const Course = require('../models/Course');
const { logSecurityEvent, getRecentAuditLogs } = require('../services/auditService');
const {
  fallbackUsers,
  fallbackStudentProfiles,
  fallbackRecruiterProfiles,
  fallbackPlacementProfiles,
  fallbackPassports,
  fallbackPassport,
  fallbackEvidence,
  fallbackAssessments,
  fallbackAssessmentAttempts,
  fallbackRoadmaps,
  fallbackCourses,
  saveStore,
} = require('../services/fallbackStore');

// Helper: Generate Admin JWT
const generateAdminToken = (id, email, role) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured on the server.');
  }
  return jwt.sign({ id, email, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// ==========================================
// 1. ADMIN AUTHENTICATION & SETTINGS
// ==========================================

// @desc    Admin Portal Login
// @route   POST /api/v1/admin/auth/login
// @access  Public
const adminLogin = async (req, res, next) => {
  try {
    const { email, identifier, userId, password } = req.body;
    const rawIdentifier = (email || identifier || userId || '').trim();
    if (!rawIdentifier || !password) {
      return res.status(400).json({ success: false, message: 'Please provide both administrator email / ID and password.' });
    }

    const normalizedIdentifier = rawIdentifier.toLowerCase();

    if (mongoose.connection.readyState !== 1) {
      const user = (fallbackUsers || []).find(
        (u) =>
          (u.email && u.email.toLowerCase() === normalizedIdentifier) ||
          (u._id && u._id.toString() === rawIdentifier)
      );
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
      }

      if (user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Access denied: Admin credentials required.' });
      }

      if (user.status === 'suspended' || user.status === 'deactivated') {
        return res.status(403).json({ success: false, message: `Your admin account is ${user.status}.` });
      }

      const hasValidHash = typeof user.password === 'string' && /^\$2[aby]\$/.test(user.password);
      const isMatch = hasValidHash ? await bcrypt.compare(password, user.password) : false;

      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
      }

      const token = generateAdminToken(user._id, user.email, user.role);

      logSecurityEvent({
        user: user._id,
        userEmail: user.email,
        userRole: user.role,
        action: 'ADMIN_LOGIN_SUCCESS',
        resourceType: 'ADMIN_AUTH',
        ipAddress: req.ip,
      });

      return res.json({
        success: true,
        token,
        user: {
          id: user._id,
          _id: user._id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
          avatar: user.avatar || '',
          status: user.status || 'active',
        },
      });
    }

    let user = null;
    if (normalizedIdentifier.includes('@')) {
      user = await User.findOne({ email: normalizedIdentifier }).select('+password');
    } else if (mongoose.Types.ObjectId.isValid(rawIdentifier)) {
      user = await User.findById(rawIdentifier).select('+password');
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied: Admin credentials required.' });
    }

    if (user.status === 'suspended' || user.status === 'deactivated') {
      return res.status(403).json({ success: false, message: `Your admin account is ${user.status}.` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }

    const token = generateAdminToken(user._id, user.email, user.role);

    logSecurityEvent({
      user: user._id,
      userEmail: user.email,
      userRole: user.role,
      action: 'ADMIN_LOGIN_SUCCESS',
      resourceType: 'ADMIN_AUTH',
      ipAddress: req.ip,
    });

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        avatar: user.avatar || '',
        status: user.status || 'active',
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Admin Profile
// @route   GET /api/v1/admin/settings/profile
// @access  Private (Admin)
const getAdminProfile = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: {
        id: req.user._id,
        email: req.user.email,
        fullName: req.user.fullName,
        role: req.user.role,
        avatar: req.user.avatar || '',
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Admin Profile
// @route   PUT /api/v1/admin/settings/profile
// @access  Private (Admin)
const updateAdminProfile = async (req, res, next) => {
  try {
    const { fullName, avatar } = req.body;

    if (mongoose.connection.readyState !== 1) {
      const u = (fallbackUsers || []).find((x) => x._id === req.user._id);
      if (u) {
        if (fullName) u.fullName = fullName;
        if (avatar !== undefined) u.avatar = avatar;
        saveStore();
      }
      return res.json({ success: true, message: 'Profile updated successfully.', user: u });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { fullName, avatar } },
      { new: true }
    ).select('-password');

    res.json({ success: true, message: 'Profile updated successfully.', user });
  } catch (error) {
    next(error);
  }
};

// @desc    Change Admin Password
// @route   PUT /api/v1/admin/settings/change-password
// @access  Private (Admin)
const changeAdminPassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8) {
      return res.status(400).json({ success: false, message: 'New password must be at least 8 characters long.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const u = (fallbackUsers || []).find((x) => x._id === req.user._id);
      if (!u) return res.status(404).json({ success: false, message: 'User not found.' });

      const hasValidHash = typeof u.password === 'string' && /^\$2[aby]\$/.test(u.password);
      const isMatch = hasValidHash ? await bcrypt.compare(currentPassword, u.password) : false;
      if (!isMatch) return res.status(400).json({ success: false, message: 'Current password is incorrect.' });

      u.password = await bcrypt.hash(newPassword, 10);
      saveStore();

      logSecurityEvent({
        user: req.user._id,
        userEmail: req.user.email,
        userRole: req.user.role,
        action: 'ADMIN_PASSWORD_CHANGED',
        resourceType: 'ADMIN_AUTH',
        ipAddress: req.ip,
      });

      return res.json({ success: true, message: 'Password changed successfully.' });
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
    }

    user.password = newPassword;
    await user.save();

    logSecurityEvent({
      user: req.user._id,
      userEmail: req.user.email,
      userRole: req.user.role,
      action: 'ADMIN_PASSWORD_CHANGED',
      resourceType: 'ADMIN_AUTH',
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Password changed successfully.' });
  } catch (error) {
    next(error);
  }
};

// @desc    Create New Authorized Admin Account
// @route   POST /api/v1/admin/settings/admins
// @access  Private (Admin)
const createAdminAccount = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters long.' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (mongoose.connection.readyState !== 1) {
      const existing = (fallbackUsers || []).find((u) => u.email.toLowerCase() === normalizedEmail);
      if (existing) {
        return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
      }

      const hash = await bcrypt.hash(password, 10);
      const newAdmin = {
        _id: `adm_${Date.now()}`,
        fullName,
        email: normalizedEmail,
        password: hash,
        role: 'admin',
        status: 'active',
        createdAt: new Date(),
      };

      fallbackUsers.unshift(newAdmin);
      saveStore();

      logSecurityEvent({
        user: req.user._id,
        userEmail: req.user.email,
        userRole: req.user.role,
        action: 'ADMIN_ACCOUNT_CREATED',
        resourceType: 'USER',
        resourceId: newAdmin._id,
        details: { targetEmail: normalizedEmail },
        ipAddress: req.ip,
      });

      return res.status(201).json({ success: true, message: 'New admin account created.', admin: { id: newAdmin._id, email: newAdmin.email, fullName: newAdmin.fullName } });
    }

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    const adminUser = await User.create({
      fullName,
      email: normalizedEmail,
      password,
      role: 'admin',
      status: 'active',
      isEmailVerified: true,
    });

    logSecurityEvent({
      user: req.user._id,
      userEmail: req.user.email,
      userRole: req.user.role,
      action: 'ADMIN_ACCOUNT_CREATED',
      resourceType: 'USER',
      resourceId: adminUser._id.toString(),
      details: { targetEmail: normalizedEmail },
      ipAddress: req.ip,
    });

    res.status(201).json({ success: true, message: 'New admin account created.', admin: { id: adminUser._id, email: adminUser.email, fullName: adminUser.fullName } });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Admin Audit Activity Logs
// @route   GET /api/v1/admin/settings/audit-logs
// @access  Private (Admin)
const getAdminAuditLogs = async (req, res, next) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 50;
    const logs = getRecentAuditLogs(limit);
    res.json({ success: true, logs });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 2. ADMIN DASHBOARD OVERVIEW
// ==========================================

// @desc    Admin Master Dashboard Statistics & Telemetry
// @route   GET /api/v1/admin/dashboard/overview
// @access  Private (Admin)
const getDashboardOverview = async (req, res, next) => {
  try {
    let totalStudents = 0;
    let totalRecruiters = 0;
    let totalPlacementOfficers = 0;
    let totalActiveUsers = 0;
    let totalRoadmaps = 0;
    let totalCourses = 0;
    let totalAssessments = 0;
    let recentActivities = [];

    if (mongoose.connection.readyState === 1) {
      const [stuCount, recCount, poCount, activeCount, rmCount, crsCount, assCount] = await Promise.all([
        User.countDocuments({ role: 'student' }),
        User.countDocuments({ role: 'recruiter' }),
        User.countDocuments({ role: 'placement_officer' }),
        User.countDocuments({ status: 'active' }),
        Roadmap.countDocuments({ status: { $ne: 'deactivated' } }),
        Course.countDocuments({ status: 'active' }),
        Assessment.countDocuments(),
      ]);

      totalStudents = stuCount;
      totalRecruiters = recCount;
      totalPlacementOfficers = poCount;
      totalActiveUsers = activeCount;
      totalRoadmaps = rmCount;
      totalCourses = crsCount;
      totalAssessments = assCount;
      recentActivities = getRecentAuditLogs(20);
    } else {
      const users = fallbackUsers || [];
      totalStudents = users.filter((u) => u.role === 'student').length;
      totalRecruiters = users.filter((u) => u.role === 'recruiter').length;
      totalPlacementOfficers = users.filter((u) => u.role === 'placement_officer').length;
      totalActiveUsers = users.filter((u) => u.status === 'active').length;
      totalRoadmaps = (fallbackRoadmaps || []).filter((r) => r.status !== 'deactivated').length;
      totalCourses = (fallbackCourses || []).filter((c) => c.status === 'active').length;
      totalAssessments = (fallbackAssessments || []).length;
      recentActivities = getRecentAuditLogs(20);
    }

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalRecruiters,
        totalPlacementOfficers,
        totalActiveUsers,
        totalRoadmaps,
        totalCourses,
        totalAssessments,
      },
      recentActivities,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 3. USER MANAGEMENT
// ==========================================

// @desc    View all registered users with search & filters
// @route   GET /api/v1/admin/users
// @access  Private (Admin)
const getUsers = async (req, res, next) => {
  try {
    const { search, role, status } = req.query;

    if (mongoose.connection.readyState !== 1) {
      let list = fallbackUsers || [];
      if (role && role !== 'all') list = list.filter((u) => u.role === role);
      if (status && status !== 'all') list = list.filter((u) => u.status === status);
      if (search) {
        const q = search.toLowerCase();
        list = list.filter((u) => (u.fullName || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q));
      }

      return res.json({
        success: true,
        count: list.length,
        users: list.map((u) => ({
          _id: u._id,
          fullName: u.fullName,
          email: u.email,
          role: u.role,
          status: u.status || 'active',
          createdAt: u.createdAt || new Date(),
        })),
      });
    }

    const query = {};
    if (role && role !== 'all') query.role = role;
    if (status && status !== 'all') query.status = status;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user deep-dive details
// @route   GET /api/v1/admin/users/:id
// @access  Private (Admin)
const getUserDetails = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const u = (fallbackUsers || []).find((x) => x._id === id);
      if (!u) return res.status(404).json({ success: false, message: 'User not found.' });

      const studentProfile = fallbackStudentProfiles[id] || null;
      const recruiterProfile = fallbackRecruiterProfiles[id] || null;
      const placementProfile = fallbackPlacementProfiles[id] || null;
      const passport = fallbackPassports[id] || null;
      const evidence = (fallbackEvidence || []).filter((e) => e.student === id);
      const attempts = (fallbackAssessmentAttempts || []).filter((a) => a.student === id);

      return res.json({
        success: true,
        user: {
          _id: u._id,
          fullName: u.fullName,
          email: u.email,
          role: u.role,
          status: u.status || 'active',
          profile: studentProfile || recruiterProfile || placementProfile,
          passport,
          evidence,
          attempts,
        },
      });
    }

    const user = await User.findById(id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

    let profile = null;
    let passport = null;
    let evidence = [];
    let attempts = [];

    if (user.role === 'student') {
      [profile, passport, evidence, attempts] = await Promise.all([
        StudentProfile.findOne({ user: id }),
        SkillPassport.findOne({ student: id }),
        Evidence.find({ student: id }),
        AssessmentAttempt.find({ student: id }).populate('assessment', 'title domain'),
      ]);
    } else if (user.role === 'recruiter') {
      profile = await RecruiterProfile.findOne({ user: id });
    } else if (user.role === 'placement_officer') {
      profile = await PlacementOfficerProfile.findOne({ user: id });
    }

    res.json({
      success: true,
      user: {
        ...user.toObject(),
        profile,
        passport,
        evidence,
        attempts,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Change user account status (active / suspended / deactivated)
// @route   PUT /api/v1/admin/users/:id/status
// @access  Private (Admin)
const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['active', 'suspended', 'deactivated'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Valid status is required.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const u = (fallbackUsers || []).find((x) => x._id === id);
      if (!u) return res.status(404).json({ success: false, message: 'User not found.' });
      u.status = status;
      saveStore();

      logSecurityEvent({
        user: req.user._id,
        userEmail: req.user.email,
        userRole: req.user.role,
        action: 'USER_STATUS_CHANGED',
        resourceType: 'USER',
        resourceId: id,
        details: { targetEmail: u.email, newStatus: status },
        ipAddress: req.ip,
      });

      return res.json({ success: true, message: `Account status updated to ${status}.`, user: u });
    }

    const user = await User.findByIdAndUpdate(id, { $set: { status } }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

    logSecurityEvent({
      user: req.user._id,
      userEmail: req.user.email,
      userRole: req.user.role,
      action: 'USER_STATUS_CHANGED',
      resourceType: 'USER',
      resourceId: id,
      details: { targetEmail: user.email, newStatus: status },
      ipAddress: req.ip,
    });

    res.json({ success: true, message: `Account status updated to ${status}.`, user });
  } catch (error) {
    next(error);
  }
};

// @desc    Manage / Change User Role
// @route   PUT /api/v1/admin/users/:id/role
// @access  Private (Admin)
const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['student', 'recruiter', 'placement_officer', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Valid role is required.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const u = (fallbackUsers || []).find((x) => x._id === id);
      if (!u) return res.status(404).json({ success: false, message: 'User not found.' });
      u.role = role;
      saveStore();

      logSecurityEvent({
        user: req.user._id,
        userEmail: req.user.email,
        userRole: req.user.role,
        action: 'USER_ROLE_CHANGED',
        resourceType: 'USER',
        resourceId: id,
        details: { targetEmail: u.email, newRole: role },
        ipAddress: req.ip,
      });

      return res.json({ success: true, message: `User role updated to ${role}.`, user: u });
    }

    const user = await User.findByIdAndUpdate(id, { $set: { role } }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

    logSecurityEvent({
      user: req.user._id,
      userEmail: req.user.email,
      userRole: req.user.role,
      action: 'USER_ROLE_CHANGED',
      resourceType: 'USER',
      resourceId: id,
      details: { targetEmail: user.email, newRole: role },
      ipAddress: req.ip,
    });

    res.json({ success: true, message: `User role updated to ${role}.`, user });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 4. CAREER ROADMAP MANAGEMENT
// ==========================================

// @desc    Get all roadmaps for admin
// @route   GET /api/v1/admin/roadmaps
// @access  Private (Admin)
const getAdminRoadmaps = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, count: fallbackRoadmaps.length, roadmaps: fallbackRoadmaps });
    }
    const roadmaps = await Roadmap.find().sort({ createdAt: -1 });
    res.json({ success: true, count: roadmaps.length, roadmaps });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new roadmap
// @route   POST /api/v1/admin/roadmaps
// @access  Private (Admin)
const createRoadmap = async (req, res, next) => {
  try {
    const { title, slug, description, category, estimatedDuration, requiredSkills, modules } = req.body;
    if (!title || !slug) {
      return res.status(400).json({ success: false, message: 'Title and URL slug are required.' });
    }

    const cleanSlug = slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-');

    if (mongoose.connection.readyState !== 1) {
      const existing = (fallbackRoadmaps || []).find((r) => r.slug === cleanSlug);
      if (existing) return res.status(400).json({ success: false, message: 'Roadmap with this slug already exists.' });

      const newRm = {
        _id: `rm_${Date.now()}`,
        title,
        slug: cleanSlug,
        description: description || '',
        category: category || 'Web Development',
        estimatedDuration: estimatedDuration || '6 Months',
        status: 'published',
        requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : (requiredSkills || '').split(',').map((s) => s.trim()).filter(Boolean),
        modules: modules || [],
        createdAt: new Date(),
      };

      fallbackRoadmaps.unshift(newRm);
      saveStore();

      logSecurityEvent({
        user: req.user._id,
        userEmail: req.user.email,
        userRole: req.user.role,
        action: 'ROADMAP_CREATED',
        resourceType: 'ROADMAP',
        resourceId: newRm._id,
        details: { title, slug: cleanSlug },
        ipAddress: req.ip,
      });

      return res.status(201).json({ success: true, roadmap: newRm });
    }

    const existing = await Roadmap.findOne({ slug: cleanSlug });
    if (existing) return res.status(400).json({ success: false, message: 'Roadmap with this slug already exists.' });

    const roadmap = await Roadmap.create({
      title,
      slug: cleanSlug,
      description,
      category,
      estimatedDuration,
      requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : (requiredSkills || '').split(',').map((s) => s.trim()).filter(Boolean),
      modules: modules || [],
      createdBy: req.user._id,
    });

    logSecurityEvent({
      user: req.user._id,
      userEmail: req.user.email,
      userRole: req.user.role,
      action: 'ROADMAP_CREATED',
      resourceType: 'ROADMAP',
      resourceId: roadmap._id.toString(),
      details: { title, slug: cleanSlug },
      ipAddress: req.ip,
    });

    res.status(201).json({ success: true, roadmap });
  } catch (error) {
    next(error);
  }
};

// @desc    Update roadmap details or status
// @route   PUT /api/v1/admin/roadmaps/:id
// @access  Private (Admin)
const updateRoadmap = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (mongoose.connection.readyState !== 1) {
      const rm = (fallbackRoadmaps || []).find((r) => r._id === id || r.slug === id);
      if (!rm) return res.status(404).json({ success: false, message: 'Roadmap not found.' });

      Object.assign(rm, updates, { updatedAt: new Date() });
      saveStore();

      return res.json({ success: true, message: 'Roadmap updated successfully.', roadmap: rm });
    }

    const roadmap = await Roadmap.findOneAndUpdate(
      { $or: [{ _id: mongoose.isValidObjectId(id) ? id : null }, { slug: id }] },
      { $set: updates },
      { new: true }
    );

    if (!roadmap) return res.status(404).json({ success: false, message: 'Roadmap not found.' });

    res.json({ success: true, message: 'Roadmap updated successfully.', roadmap });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete or deactivate roadmap
// @route   DELETE /api/v1/admin/roadmaps/:id
// @access  Private (Admin)
const deleteRoadmap = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const idx = (fallbackRoadmaps || []).findIndex((r) => r._id === id || r.slug === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Roadmap not found.' });
      fallbackRoadmaps.splice(idx, 1);
      saveStore();
      return res.json({ success: true, message: 'Roadmap removed successfully.' });
    }

    await Roadmap.findOneAndDelete({
      $or: [{ _id: mongoose.isValidObjectId(id) ? id : null }, { slug: id }],
    });

    res.json({ success: true, message: 'Roadmap removed successfully.' });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 5. STUDY MATERIAL MANAGEMENT
// ==========================================

// @desc    Add study material to a roadmap topic
// @route   POST /api/v1/admin/roadmaps/:slug/topics/:topicId/materials
// @access  Private (Admin)
const addStudyMaterial = async (req, res, next) => {
  try {
    const { slug, topicId } = req.params;
    const { title, type, content, url } = req.body;

    if (!title) return res.status(400).json({ success: false, message: 'Material title is required.' });

    let fileUrl = url || '';
    let fileName = '';
    let fileSize = 0;
    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`;
      fileName = req.file.originalname;
      fileSize = req.file.size;
    }

    const materialItem = {
      _id: `mat_${Date.now()}`,
      title,
      type: type || 'notes',
      content: content || '',
      url: fileUrl,
      fileName,
      fileSize,
      createdAt: new Date(),
    };

    if (mongoose.connection.readyState !== 1) {
      const rm = (fallbackRoadmaps || []).find((r) => r.slug === slug || r._id === slug);
      if (!rm) return res.status(404).json({ success: false, message: 'Roadmap not found.' });

      for (const mod of rm.modules || []) {
        const t = (mod.topics || []).find((x) => x.topicId === topicId);
        if (t) {
          if (!t.materials) t.materials = [];
          t.materials.push(materialItem);
          saveStore();
          return res.status(201).json({ success: true, message: 'Material added.', material: materialItem });
        }
      }
      return res.status(404).json({ success: false, message: 'Topic not found in roadmap.' });
    }

    const roadmap = await Roadmap.findOne({
      $or: [{ _id: mongoose.isValidObjectId(slug) ? slug : null }, { slug }],
    });
    if (!roadmap) return res.status(404).json({ success: false, message: 'Roadmap not found.' });

    let topicFound = false;
    for (const mod of roadmap.modules || []) {
      const t = (mod.topics || []).find((x) => x.topicId === topicId);
      if (t) {
        if (!t.materials) t.materials = [];
        t.materials.push(materialItem);
        topicFound = true;
        break;
      }
    }

    if (!topicFound) return res.status(404).json({ success: false, message: 'Topic not found in roadmap.' });

    await roadmap.save();
    res.status(201).json({ success: true, message: 'Material added.', material: materialItem });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 6. FREE COURSE MANAGEMENT
// ==========================================

// @desc    Get all free courses
// @route   GET /api/v1/admin/courses
// @access  Private (Admin)
const getCourses = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, count: fallbackCourses.length, courses: fallbackCourses });
    }
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json({ success: true, count: courses.length, courses });
  } catch (error) {
    next(error);
  }
};

// @desc    Add free course
// @route   POST /api/v1/admin/courses
// @access  Private (Admin)
const addCourse = async (req, res, next) => {
  try {
    const { title, provider, url, skillLevel, duration, isFree, hasCertificate, category, assignedRoadmapSlug } = req.body;
    if (!title || !provider || !url) {
      return res.status(400).json({ success: false, message: 'Course title, provider, and URL are required.' });
    }

    const courseItem = {
      title,
      provider,
      url,
      skillLevel: skillLevel || 'Beginner',
      duration: duration || 'Self-paced',
      isFree: isFree !== undefined ? isFree : true,
      hasCertificate: hasCertificate !== undefined ? hasCertificate : false,
      status: 'active',
      category: category || 'General',
      assignedRoadmapSlug: assignedRoadmapSlug || '',
    };

    if (mongoose.connection.readyState !== 1) {
      const newCrs = {
        _id: `crs_${Date.now()}`,
        ...courseItem,
        createdAt: new Date(),
      };
      fallbackCourses.unshift(newCrs);
      saveStore();
      return res.status(201).json({ success: true, course: newCrs });
    }

    const course = await Course.create(courseItem);
    res.status(201).json({ success: true, course });
  } catch (error) {
    next(error);
  }
};

// @desc    Update course
// @route   PUT /api/v1/admin/courses/:id
// @access  Private (Admin)
const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (mongoose.connection.readyState !== 1) {
      const crs = (fallbackCourses || []).find((c) => c._id === id);
      if (!crs) return res.status(404).json({ success: false, message: 'Course not found.' });
      Object.assign(crs, updates, { updatedAt: new Date() });
      saveStore();
      return res.json({ success: true, message: 'Course updated successfully.', course: crs });
    }

    const course = await Course.findByIdAndUpdate(id, { $set: updates }, { new: true });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });

    res.json({ success: true, message: 'Course updated successfully.', course });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete course
// @route   DELETE /api/v1/admin/courses/:id
// @access  Private (Admin)
const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const idx = (fallbackCourses || []).findIndex((c) => c._id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Course not found.' });
      fallbackCourses.splice(idx, 1);
      saveStore();
      return res.json({ success: true, message: 'Course removed successfully.' });
    }

    await Course.findByIdAndDelete(id);
    res.json({ success: true, message: 'Course removed successfully.' });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 7. ASSESSMENT MANAGEMENT & INTEGRITY
// ==========================================

// @desc    Get assessments and recent attempt results
// @route   GET /api/v1/admin/assessments
// @access  Private (Admin)
const getAssessments = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const attempts = fallbackAssessmentAttempts || [];
      const violations = attempts.filter((a) => (a.violations || []).length > 0);
      return res.json({
        success: true,
        assessments: fallbackAssessments || [],
        attempts,
        violations,
      });
    }

    const [assessments, attempts, violations] = await Promise.all([
      Assessment.find().sort({ createdAt: -1 }),
      AssessmentAttempt.find().populate('student', 'fullName email').populate('assessment', 'title domain').sort({ createdAt: -1 }).limit(50),
      AssessmentAttempt.find({ 'violations.0': { $exists: true } }).populate('student', 'fullName email').populate('assessment', 'title domain').sort({ updatedAt: -1 }).limit(30),
    ]);

    res.json({ success: true, assessments, attempts, violations });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new assessment
// @route   POST /api/v1/admin/assessments
// @access  Private (Admin)
const createAssessment = async (req, res, next) => {
  try {
    const { title, domain, description, durationMinutes, passingScorePercentage, questions, primarySkills } = req.body;
    if (!title || !domain) {
      return res.status(400).json({ success: false, message: 'Title and domain are required.' });
    }

    const payload = {
      title,
      domain,
      description: description || '',
      durationMinutes: durationMinutes || 40,
      passingScorePercentage: passingScorePercentage || 75,
      questions: questions || [],
      primarySkills: primarySkills || [domain],
    };

    if (mongoose.connection.readyState !== 1) {
      const newAss = {
        _id: `ass_${Date.now()}`,
        ...payload,
        createdAt: new Date(),
      };
      fallbackAssessments.unshift(newAss);
      saveStore();
      return res.status(201).json({ success: true, assessment: newAss });
    }

    const assessment = await Assessment.create(payload);
    res.status(201).json({ success: true, assessment });
  } catch (error) {
    next(error);
  }
};

// @desc    Update assessment questions or rules
// @route   PUT /api/v1/admin/assessments/:id
// @access  Private (Admin)
const updateAssessment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (mongoose.connection.readyState !== 1) {
      const ass = (fallbackAssessments || []).find((a) => a._id === id);
      if (!ass) return res.status(404).json({ success: false, message: 'Assessment not found.' });
      Object.assign(ass, updates, { updatedAt: new Date() });
      saveStore();
      return res.json({ success: true, message: 'Assessment updated.', assessment: ass });
    }

    const assessment = await Assessment.findByIdAndUpdate(id, { $set: updates }, { new: true });
    if (!assessment) return res.status(404).json({ success: false, message: 'Assessment not found.' });

    res.json({ success: true, message: 'Assessment updated.', assessment });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 8. EVIDENCE MANAGEMENT
// ==========================================

// @desc    Get submitted evidence for admin audit (Latest submissions first)
// @route   GET /api/v1/admin/evidence
// @access  Private (Admin)
const getEvidence = async (req, res, next) => {
  try {
    const { status, type, search } = req.query;

    if (mongoose.connection.readyState !== 1) {
      let list = fallbackEvidence || [];
      if (status && status !== 'all') {
        list = list.filter((e) => (e.verificationStatus || '').toLowerCase() === status.toLowerCase());
      }
      if (type && type !== 'all') {
        list = list.filter((e) => (e.type || '').toLowerCase() === type.toLowerCase());
      }

      let populated = list.map((e) => {
        const studentId = (e.student?._id || e.student)?.toString();
        const u = (fallbackUsers || []).find((x) => x._id?.toString() === studentId);
        const sp =
          fallbackStudentProfiles?.[studentId] ||
          (studentId === '660000000000000000000001' ? fallbackStudentProfiles?.['660000000000000000000001'] : null);
        return {
          ...e,
          student: {
            _id: studentId,
            fullName: u?.fullName || e.studentName || 'Student Candidate',
            email: u?.email || e.studentEmail || '',
            department: sp?.department || e.studentDepartment || 'Computer Science & Engineering',
            rollNumber: sp?.rollNumber || e.studentRollNumber || '',
          },
        };
      });

      if (search && search.trim()) {
        const q = search.trim().toLowerCase();
        populated = populated.filter(
          (e) =>
            (e.title && e.title.toLowerCase().includes(q)) ||
            (e.student?.fullName && e.student.fullName.toLowerCase().includes(q)) ||
            (e.student?.email && e.student.email.toLowerCase().includes(q)) ||
            (e.courseName && e.courseName.toLowerCase().includes(q)) ||
            (e.companyName && e.companyName.toLowerCase().includes(q)) ||
            (e.certificateId && e.certificateId.toLowerCase().includes(q)) ||
            (e.type && e.type.toLowerCase().includes(q))
        );
      }

      // Requirement 1: Display the most recently submitted evidence first (submitted_at / createdAt descending)
      populated.sort(
        (a, b) => new Date(b.createdAt || b.submitted_at || 0) - new Date(a.createdAt || a.submitted_at || 0)
      );

      return res.json({ success: true, count: populated.length, evidence: populated });
    }

    const query = {};
    if (status && status !== 'all') query.verificationStatus = status;
    if (type && type !== 'all') query.type = type;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { courseName: regex },
        { companyName: regex },
        { studentName: regex },
        { certificateId: regex },
      ];
    }

    const evidence = await Evidence.find(query).populate('student', 'fullName email').sort({ createdAt: -1 });
    res.json({ success: true, count: evidence.length, evidence });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve or reject submitted evidence and update student's Skill Passport
// @route   PUT /api/v1/admin/evidence/:id/verify
// @access  Private (Admin)
const verifyEvidence = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;

    if (!['verified', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be verified or rejected.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const ev = (fallbackEvidence || []).find((e) => e._id === id || e.id === id);
      if (!ev) return res.status(404).json({ success: false, message: 'Evidence record not found.' });

      ev.verificationStatus = status;
      ev.verificationNotes = remarks || `Audited by Admin: ${status === 'verified' ? 'Approved & Accredited' : 'Rejected'}`;
      ev.verifiedBy = req.user._id;
      ev.verifiedAt = new Date();

      // If approved, update student's Skill Passport immediately
      if (status === 'verified' && ev.student) {
        const studentId = (ev.student?._id || ev.student)?.toString();
        const passport =
          fallbackPassports?.[studentId] || (studentId === '660000000000000000000001' ? fallbackPassport : null);
        if (passport) {
          const associated = Array.isArray(ev.associatedSkills) && ev.associatedSkills.length
            ? ev.associatedSkills
            : [ev.relatedSkill].filter(Boolean);

          associated.forEach((skillName) => {
            const existing = (passport.skills || []).find(
              (s) => s.skillName?.toLowerCase() === skillName.toLowerCase()
            );
            if (existing) {
              existing.status = 'verified';
              existing.statusReason = `Verified via audited ${ev.type} certificate (${ev.title}) by Admin.`;
              if (!existing.assessmentScore || existing.assessmentScore < 85) existing.assessmentScore = 90;
            } else {
              passport.skills.push({
                skillName,
                normalizedName: skillName.toLowerCase(),
                category: ev.type === 'course' ? 'Certifications' : 'Demonstrated Competency',
                status: 'verified',
                proficiency: 'Advanced',
                assessmentScore: 90,
                statusReason: `Verified via audited ${ev.type} certificate (${ev.title}) by Admin.`,
              });
            }
          });

          const verifiedSkillsCount = (passport.skills || []).filter((s) => s.status === 'verified').length;
          passport.jobReadinessIndex = Math.min(
            100,
            Math.max(passport.jobReadinessIndex || 50, 60 + verifiedSkillsCount * 8)
          );
          if (passport.jobReadinessIndex >= 75) passport.readinessTier = 'Placement Ready';
          else if (passport.jobReadinessIndex >= 50) passport.readinessTier = 'Developing';
        }
      }

      saveStore();

      logSecurityEvent({
        user: req.user._id,
        userEmail: req.user.email,
        userRole: req.user.role,
        action: `EVIDENCE_${status.toUpperCase()}`,
        resourceType: 'EVIDENCE',
        resourceId: id,
        details: { remarks, studentId: ev.student },
        ipAddress: req.ip,
      });

      return res.json({ success: true, message: `Evidence marked as ${status}.`, evidence: ev });
    }

    const evidence = await Evidence.findByIdAndUpdate(
      id,
      {
        $set: {
          verificationStatus: status,
          verificationNotes: remarks || `Audited by Admin: ${status === 'verified' ? 'Approved & Accredited' : 'Rejected'}`,
          verifiedBy: req.user._id,
          verifiedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!evidence) return res.status(404).json({ success: false, message: 'Evidence not found.' });

    // Update student's Skill Passport in MongoDB
    if (status === 'verified' && evidence.student) {
      const passport = await SkillPassport.findOne({ student: evidence.student });
      if (passport) {
        const associated = Array.isArray(evidence.associatedSkills) && evidence.associatedSkills.length
          ? evidence.associatedSkills
          : [evidence.relatedSkill].filter(Boolean);

        associated.forEach((skillName) => {
          const existing = passport.skills.find(
            (s) => s.skillName.toLowerCase() === skillName.toLowerCase()
          );
          if (existing) {
            existing.status = 'verified';
            existing.statusReason = `Verified via audited ${evidence.type} certificate (${evidence.title}) by Admin.`;
            if (!existing.assessmentScore || existing.assessmentScore < 85) existing.assessmentScore = 90;
          } else {
            passport.skills.push({
              skillName,
              normalizedName: skillName.toLowerCase(),
              category: evidence.type === 'course' ? 'Certifications' : 'Demonstrated Competency',
              status: 'verified',
              proficiency: 'Advanced',
              assessmentScore: 90,
              statusReason: `Verified via audited ${evidence.type} certificate (${evidence.title}) by Admin.`,
            });
          }
        });

        const verifiedSkillsCount = passport.skills.filter((s) => s.status === 'verified').length;
        passport.jobReadinessIndex = Math.min(
          100,
          Math.max(passport.jobReadinessIndex || 50, 60 + verifiedSkillsCount * 8)
        );
        if (passport.jobReadinessIndex >= 75) passport.readinessTier = 'Placement Ready';
        else if (passport.jobReadinessIndex >= 50) passport.readinessTier = 'Developing';
        await passport.save();
      }
    }

    logSecurityEvent({
      user: req.user._id,
      userEmail: req.user.email,
      userRole: req.user.role,
      action: `EVIDENCE_${status.toUpperCase()}`,
      resourceType: 'EVIDENCE',
      resourceId: id,
      details: { remarks, studentId: evidence.student },
      ipAddress: req.ip,
    });

    res.json({ success: true, message: `Evidence marked as ${status}.`, evidence });
  } catch (error) {
    next(error);
  }
};

// @desc    Get and stream evidence certificate document or image for admin review
// @route   GET /api/v1/admin/evidence/:id/file
// @access  Private (Admin)
const getAdminEvidenceFile = async (req, res, next) => {
  try {
    const { id } = req.params;
    let ev = null;

    if (mongoose.connection.readyState === 1) {
      ev = await Evidence.findById(id);
    } else {
      ev = (fallbackEvidence || []).find((e) => e._id?.toString() === id || e.id?.toString() === id);
    }

    if (!ev) {
      return res.status(404).json({ success: false, message: 'Certificate evidence record not found.' });
    }

    if (!ev.fileUrl && !ev.fileName) {
      return res.status(404).json({
        success: false,
        message: 'No certificate document file was uploaded for this submission.',
      });
    }

    const uploadsDir = path.resolve(__dirname, '../uploads');
    let resolvedFilename = '';

    if (ev.fileUrl) {
      const cleanUrl = ev.fileUrl.replace(/\\/g, '/');
      const filenameMatch = cleanUrl.split('/uploads/')[1] || path.basename(cleanUrl);
      resolvedFilename = filenameMatch;
    } else if (ev.fileName) {
      resolvedFilename = ev.fileName;
    }

    let filePath = path.join(uploadsDir, resolvedFilename);

    if (!fs.existsSync(filePath)) {
      if (fs.existsSync(uploadsDir)) {
        const files = fs.readdirSync(uploadsDir);
        const match = files.find(
          (f) =>
            f === resolvedFilename ||
            (ev.fileName && f.endsWith(ev.fileName)) ||
            (ev.fileName && f.includes(ev.fileName))
        );
        if (match) {
          filePath = path.join(uploadsDir, match);
        }
      }
    }

    if (!filePath.startsWith(uploadsDir)) {
      return res.status(403).json({ success: false, message: 'Invalid file path.' });
    }

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return res.status(404).json({
        success: false,
        message: 'Certificate file is unavailable on the storage server.',
      });
    }

    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes = {
      '.pdf': 'application/pdf',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.webp': 'image/webp',
      '.gif': 'image/gif',
    };
    const contentType = mimeTypes[ext] || ev.fileMimeType || 'application/octet-stream';

    res.setHeader('Content-Type', contentType);
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${encodeURIComponent(ev.fileName || path.basename(filePath))}"`
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');

    const readStream = fs.createReadStream(filePath);
    readStream.pipe(res);
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 9. REPORTS & EXPORTS
// ==========================================

// @desc    Export CSV Reports
// @route   GET /api/v1/admin/reports/csv
// @access  Private (Admin)
const exportReportCSV = async (req, res, next) => {
  try {
    const { type } = req.query; // 'users' | 'assessments' | 'evidence' | 'progress'
    let csv = '';
    const filename = `skillproof_${type || 'report'}_${Date.now()}.csv`;

    if (type === 'users') {
      csv = 'User ID,Full Name,Email,Role,Status,Registered At\n';
      const users = fallbackUsers || [];
      users.forEach((u) => {
        csv += `"${u._id}","${u.fullName}","${u.email}","${u.role}","${u.status || 'active'}","${new Date(u.createdAt || Date.now()).toISOString()}"\n`;
      });
    } else if (type === 'assessments') {
      csv = 'Attempt ID,Student,Assessment,Score,Status,Violations,Date\n';
      const attempts = fallbackAssessmentAttempts || [];
      attempts.forEach((a) => {
        const student = (fallbackUsers || []).find((u) => u._id === (a.student?._id || a.student)?.toString());
        csv += `"${a._id}","${student?.fullName || 'Candidate'}","${a.assessment?.title || 'Technical Assessment'}","${a.scorePercentage || 0}%","${a.status}","${(a.violations || []).length}","${new Date(a.createdAt).toISOString()}"\n`;
      });
    } else {
      csv = 'Evidence ID,Title,Type,Student ID,Verification Status,Issuing Organization,Date\n';
      const evidence = fallbackEvidence || [];
      evidence.forEach((e) => {
        csv += `"${e._id}","${e.title}","${e.type}","${e.student}","${e.verificationStatus}","${e.issuingOrganization || e.courseProvider || 'N/A'}","${new Date(e.createdAt).toISOString()}"\n`;
      });
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};

// @desc    Export Formatted HTML / PDF Report View
// @route   GET /api/v1/admin/reports/pdf
// @access  Private (Admin)
const exportReportPDF = async (req, res, next) => {
  try {
    const users = fallbackUsers || [];
    const attempts = fallbackAssessmentAttempts || [];
    const evidence = fallbackEvidence || [];

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>SkillProof AI - Executive Platform Audit Report</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #FAF6EF; color: #252525; padding: 2.5rem; margin: 0; }
    .header { border-bottom: 2px solid #C46A45; padding-bottom: 1.5rem; margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: flex-end; }
    h1 { color: #252525; margin: 0 0 0.25rem 0; font-size: 1.8rem; }
    .metric-row { display: flex; gap: 1rem; margin-bottom: 2rem; }
    .metric-card { background: #FFFFFF; border: 1px solid #E8E1D7; border-radius: 8px; padding: 1.25rem; flex: 1; }
    .metric-value { font-size: 1.75rem; font-weight: 800; color: #C46A45; }
    table { width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 8px; overflow: hidden; margin-bottom: 2rem; }
    th { background: #252525; color: #FAF6EF; text-align: left; padding: 0.75rem 1rem; font-size: 0.85rem; }
    td { padding: 0.75rem 1rem; border-bottom: 1px solid #E8E1D7; font-size: 0.85rem; }
    @media print { body { padding: 0; background: #FFFFFF; } .print-btn { display: none; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1>SkillProof AI Platform Executive Audit Report</h1>
      <p style="color: #77736D; margin: 0;">Comprehensive Institutional Administration & Readiness Summary</p>
    </div>
    <div style="text-align: right;">
      <button onclick="window.print()" class="print-btn" style="background: #C46A45; color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; font-weight: bold; cursor: pointer;">Print / Save as PDF</button>
      <div style="color: #77736D; font-size: 0.8rem; margin-top: 4px;">Generated: ${new Date().toLocaleString()}</div>
    </div>
  </div>

  <div class="metric-row">
    <div class="metric-card">
      <div style="color: #77736D; font-size: 0.8rem; font-weight: 700;">TOTAL REGISTERED USERS</div>
      <div class="metric-value">${users.length}</div>
    </div>
    <div class="metric-card">
      <div style="color: #77736D; font-size: 0.8rem; font-weight: 700;">ASSESSMENT ATTEMPTS</div>
      <div class="metric-value">${attempts.length}</div>
    </div>
    <div class="metric-card">
      <div style="color: #77736D; font-size: 0.8rem; font-weight: 700;">VERIFIED CREDENTIALS</div>
      <div class="metric-value">${evidence.filter((e) => e.verificationStatus === 'verified').length}</div>
    </div>
  </div>

  <h3>Recent Institutional User Activity</h3>
  <table>
    <thead>
      <tr><th>Full Name</th><th>Email</th><th>Role</th><th>Status</th></tr>
    </thead>
    <tbody>
      ${users.slice(0, 15).map((u) => `<tr><td><strong>${u.fullName}</strong></td><td>${u.email}</td><td style="text-transform: capitalize;">${u.role}</td><td>${u.status || 'active'}</td></tr>`).join('')}
    </tbody>
  </table>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html');
    res.status(200).send(html);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  adminLogin,
  getAdminProfile,
  updateAdminProfile,
  changeAdminPassword,
  createAdminAccount,
  getAdminAuditLogs,
  getDashboardOverview,
  getUsers,
  getUserDetails,
  updateUserStatus,
  updateUserRole,
  getAdminRoadmaps,
  createRoadmap,
  updateRoadmap,
  deleteRoadmap,
  addStudyMaterial,
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
  getAssessments,
  createAssessment,
  updateAssessment,
  getEvidence,
  verifyEvidence,
  getAdminEvidenceFile,
  exportReportCSV,
  exportReportPDF,
};
