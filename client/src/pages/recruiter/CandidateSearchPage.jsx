import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  Users,
  ShieldCheck,
  Award,
  Filter,
  CheckCircle2,
  GraduationCap,
  ExternalLink,
  Trash2,
  Briefcase,
  Code,
  SlidersHorizontal,
  X,
  RotateCcw,
  ChevronDown,
  Check,
  FilterX,
  BadgeCheck,
  FileCheck,
  Sparkles,
} from 'lucide-react';
import api from '../../services/api';
import { ReadinessTierBadge, SkillBadge } from '../../components/Badge';
import { Modal } from '../../components/Modal';

// Popular quick-selection skills for recruiters
const POPULAR_SKILLS = [
  'React',
  'Node.js',
  'JavaScript',
  'Python',
  'Java',
  'SQL',
  'MongoDB',
  'AWS',
  'Docker',
];

export const CandidateSearchPage = () => {
  const [candidates, setCandidates] = useState([]);
  const [allCandidates, setAllCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  // 1. Career Role Filter
  const [roleFilter, setRoleFilter] = useState('');

  // 2. Technical Skills Filter (Multi-select)
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [skillSearchQuery, setSkillSearchQuery] = useState('');
  const [isSkillDropdownOpen, setIsSkillDropdownOpen] = useState(false);
  const skillDropdownRef = useRef(null);

  // 3. Job Readiness Index Filter (Predefined ranges + custom range)
  const [jriOption, setJriOption] = useState('all');
  const [customMinJri, setCustomMinJri] = useState('');
  const [customMaxJri, setCustomMaxJri] = useState('');

  // 4. Verified Evidence Filter
  const [evidenceFilter, setEvidenceFilter] = useState('all');

  // 5. Experience Level Filter
  const [experienceFilter, setExperienceFilter] = useState('all');

  // Close multi-select dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (skillDropdownRef.current && !skillDropdownRef.current.contains(event.target)) {
        setIsSkillDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch candidates from backend with query parameters
  const fetchCandidates = async (overrideParams = null) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();

      const r = overrideParams?.role ?? roleFilter;
      const sk = overrideParams?.skills ?? selectedSkills;
      const jri = overrideParams?.jriOption ?? jriOption;
      const minJ = overrideParams?.customMinJri ?? customMinJri;
      const maxJ = overrideParams?.customMaxJri ?? customMaxJri;
      const ev = overrideParams?.evidenceFilter ?? evidenceFilter;
      const exp = overrideParams?.experienceFilter ?? experienceFilter;

      if (r && r !== 'all') params.append('role', r);
      if (sk && sk.length > 0) params.append('skills', sk.join(','));

      // JRI query handling
      if (jri === 'top_tier') {
        params.append('minJri', '90');
      } else if (jri === 'high_readiness') {
        params.append('minJri', '80');
      } else if (jri === 'placement_ready') {
        params.append('minJri', '75');
      } else if (jri === 'developing') {
        params.append('minJri', '50');
        params.append('maxJri', '74');
      } else if (jri === 'needs_support') {
        params.append('maxJri', '49');
      } else if (jri === 'custom') {
        if (minJ !== '') params.append('minJri', minJ);
        if (maxJ !== '') params.append('maxJri', maxJ);
      }

      if (ev && ev !== 'all') params.append('evidence', ev);
      if (exp && exp !== 'all') params.append('experience', exp);

      const res = await api.get(`/recruiters/candidates?${params.toString()}`);
      if (res.data.success) {
        setCandidates(res.data.candidates);
        // Keep master list for available role & skill suggestions if empty
        if (allCandidates.length === 0 || !overrideParams) {
          if (!r && sk.length === 0 && jri === 'all' && ev === 'all' && exp === 'all') {
            setAllCandidates(res.data.candidates);
          }
        }
      }
    } catch (err) {
      console.error('Failed to search candidates:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchCandidates();
  }, []);

  // Compute distinct roles available from candidates
  const availableRoles = useMemo(() => {
    const list = (allCandidates.length > 0 ? allCandidates : candidates).map((c) => c.targetRole).filter(Boolean);
    const standardRoles = ['Full Stack Developer', 'Backend Developer', 'Frontend Developer', 'AI / ML Engineer', 'Data Engineer'];
    return Array.from(new Set([...list, ...standardRoles]));
  }, [allCandidates, candidates]);

  // Compute distinct skills available from candidate passports
  const availableSkills = useMemo(() => {
    const skillSet = new Set();
    const sourceList = allCandidates.length > 0 ? allCandidates : candidates;
    sourceList.forEach((c) => {
      (c.skills || []).forEach((sk) => {
        if (sk.skillName && sk.skillName.trim()) {
          skillSet.add(sk.skillName.trim());
        }
      });
    });
    // Add default popular skills to ensure comprehensive catalog
    POPULAR_SKILLS.forEach((s) => skillSet.add(s));
    return Array.from(skillSet).sort((a, b) => a.localeCompare(b));
  }, [allCandidates, candidates]);

  // Filter skills in dropdown search
  const filteredDropdownSkills = useMemo(() => {
    if (!skillSearchQuery.trim()) return availableSkills;
    const q = skillSearchQuery.toLowerCase().trim();
    return availableSkills.filter((sk) => sk.toLowerCase().includes(q));
  }, [availableSkills, skillSearchQuery]);

  // Toggle a technical skill selection
  const handleToggleSkill = (skill) => {
    setSelectedSkills((prev) => {
      if (prev.includes(skill)) {
        return prev.filter((s) => s !== skill);
      } else {
        return [...prev, skill];
      }
    });
  };

  // Quick toggle from popular skill chips
  const handleQuickSkillToggle = (skill) => {
    handleToggleSkill(skill);
  };

  // Apply filters
  const handleApplyFilters = (e) => {
    if (e) e.preventDefault();
    fetchCandidates();
  };

  // Clear all filters
  const handleClearFilters = () => {
    setRoleFilter('');
    setSelectedSkills([]);
    setJriOption('all');
    setCustomMinJri('');
    setCustomMaxJri('');
    setEvidenceFilter('all');
    setExperienceFilter('all');
    setSkillSearchQuery('');
    fetchCandidates({
      role: '',
      skills: [],
      jriOption: 'all',
      customMinJri: '',
      customMaxJri: '',
      evidenceFilter: 'all',
      experienceFilter: 'all',
    });
  };

  // Remove individual filter chip
  const handleRemoveChip = (type, val) => {
    if (type === 'role') {
      setRoleFilter('');
      fetchCandidates({ role: '' });
    } else if (type === 'skill') {
      const nextSkills = selectedSkills.filter((s) => s !== val);
      setSelectedSkills(nextSkills);
      fetchCandidates({ skills: nextSkills });
    } else if (type === 'jri') {
      setJriOption('all');
      setCustomMinJri('');
      setCustomMaxJri('');
      fetchCandidates({ jriOption: 'all', customMinJri: '', customMaxJri: '' });
    } else if (type === 'evidence') {
      setEvidenceFilter('all');
      fetchCandidates({ evidenceFilter: 'all' });
    } else if (type === 'experience') {
      setExperienceFilter('all');
      fetchCandidates({ experienceFilter: 'all' });
    }
  };

  // Delete candidate (for recruiter testing)
  const handleDeleteCandidate = async (candidateId, fullName) => {
    if (!window.confirm(`Are you sure you want to remove the student account for "${fullName}"?`)) return;
    try {
      const res = await api.delete(`/recruiters/candidates/${candidateId}`);
      if (res.data.success) {
        setCandidates((prev) => prev.filter((c) => (c.candidateId || c.passportId) !== candidateId));
        setAllCandidates((prev) => prev.filter((c) => (c.candidateId || c.passportId) !== candidateId));
      }
    } catch (err) {
      console.error('Failed to remove candidate:', err);
      alert('Failed to remove candidate account.');
    }
  };

  // Determine active filter count and chips
  const activeChips = useMemo(() => {
    const chips = [];
    if (roleFilter && roleFilter !== 'all') {
      chips.push({ id: 'role', type: 'role', label: `Role: ${roleFilter}` });
    }
    selectedSkills.forEach((sk) => {
      chips.push({ id: `skill-${sk}`, type: 'skill', val: sk, label: `Skill: ${sk}` });
    });
    if (jriOption !== 'all') {
      let jriLabel = 'JRI: All';
      if (jriOption === 'top_tier') jriLabel = 'JRI: Top Tier (≥90%)';
      else if (jriOption === 'high_readiness') jriLabel = 'JRI: High Readiness (≥80%)';
      else if (jriOption === 'placement_ready') jriLabel = 'JRI: Placement Ready (≥75%)';
      else if (jriOption === 'developing') jriLabel = 'JRI: Developing (50-74%)';
      else if (jriOption === 'needs_support') jriLabel = 'JRI: Needs Support (<50%)';
      else if (jriOption === 'custom') {
        jriLabel = `JRI: ${customMinJri || '0'}% - ${customMaxJri || '100'}%`;
      }
      chips.push({ id: 'jri', type: 'jri', label: jriLabel });
    }
    if (evidenceFilter && evidenceFilter !== 'all') {
      let evLabel = 'Evidence: All';
      if (evidenceFilter === 'projects') evLabel = 'Evidence: Verified Projects';
      else if (evidenceFilter === 'certificates') evLabel = 'Evidence: Verified Certificates';
      else if (evidenceFilter === 'internships') evLabel = 'Evidence: Verified Internships';
      else if (evidenceFilter === 'any') evLabel = 'Evidence: Any Verified Evidence';
      chips.push({ id: 'evidence', type: 'evidence', label: evLabel });
    }
    if (experienceFilter && experienceFilter !== 'all') {
      let expLabel = 'Experience: All';
      if (experienceFilter === 'fresher') expLabel = 'Exp: Fresher';
      else if (experienceFilter === 'internship') expLabel = 'Exp: Internship Experience';
      else if (experienceFilter === 'project') expLabel = 'Exp: Project Experience';
      else if (experienceFilter === 'experienced') expLabel = 'Exp: Experienced';
      chips.push({ id: 'experience', type: 'experience', label: expLabel });
    }
    return chips;
  }, [roleFilter, selectedSkills, jriOption, customMinJri, customMaxJri, evidenceFilter, experienceFilter]);

  const hasActiveFilters = activeChips.length > 0;

  return (
    <div>
      {/* Page Title Section */}
      <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0 0 0.35rem 0', color: 'var(--color-midnight)' }}>
              Search Verifiable Skill Passports
            </h2>
            <p style={{ color: 'var(--color-secondary-text)', fontSize: '0.925rem', margin: 0 }}>
              Discover accredited graduating talent filtered by proven code demonstrations, proctored test results, and verified Skill Passports.
            </p>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'var(--color-snow)',
              padding: '0.5rem 0.9rem',
              borderRadius: '9999px',
              border: '1px solid var(--color-silver)',
              fontSize: '0.825rem',
              fontWeight: 600,
              color: 'var(--color-midnight)',
            }}
          >
            <ShieldCheck size={16} color="var(--primary)" />
            <span>Cryptographically Verified Passports</span>
          </div>
        </div>
      </div>

      {/* 5 Professional Filters Section */}
      <div
        className="card"
        style={{
          marginBottom: '1.75rem',
          padding: '1.5rem',
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--color-silver)',
          boxShadow: '0 4px 12px rgba(23, 35, 61, 0.04)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid #E5E9F2',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <SlidersHorizontal size={18} color="var(--primary)" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0, color: 'var(--color-midnight)' }}>
              Student Profile Filters
            </h3>
            <span
              style={{
                backgroundColor: 'var(--color-snow)',
                color: 'var(--primary)',
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '0.15rem 0.55rem',
                borderRadius: '9999px',
                border: '1px solid var(--primary-border)',
              }}
            >
              5 Criteria
            </span>
          </div>
          {hasActiveFilters && (
            <span style={{ fontSize: '0.825rem', color: 'var(--color-secondary-text)' }}>
              {activeChips.length} filter{activeChips.length > 1 ? 's' : ''} active
            </span>
          )}
        </div>

        <form onSubmit={handleApplyFilters}>
          {/* 5 Filters Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '1.25rem',
              alignItems: 'start',
            }}
          >
            {/* Filter 1: Career Role */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  color: 'var(--color-midnight)',
                  marginBottom: '0.45rem',
                }}
              >
                <Briefcase size={15} color="var(--primary)" />
                <span>1. Career Role</span>
              </label>
              <select
                className="form-control form-select"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                style={{
                  width: '100%',
                  borderColor: roleFilter ? 'var(--primary)' : 'var(--color-silver)',
                  backgroundColor: roleFilter ? 'var(--color-snow)' : '#FFFFFF',
                  fontWeight: roleFilter ? 600 : 400,
                }}
              >
                <option value="">All Career Roles</option>
                {availableRoles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter 2: Technical Skills (Multi-select dropdown with search) */}
            <div style={{ position: 'relative' }} ref={skillDropdownRef}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  color: 'var(--color-midnight)',
                  marginBottom: '0.45rem',
                }}
              >
                <Code size={15} color="var(--primary)" />
                <span>2. Technical Skills</span>
                {selectedSkills.length > 0 && (
                  <span
                    style={{
                      marginLeft: 'auto',
                      backgroundColor: 'var(--primary)',
                      color: '#FFFFFF',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.05rem 0.4rem',
                      borderRadius: '9999px',
                    }}
                  >
                    {selectedSkills.length} selected
                  </span>
                )}
              </label>

              {/* Dropdown trigger button */}
              <button
                type="button"
                onClick={() => setIsSkillDropdownOpen((prev) => !prev)}
                className="form-control"
                style={{
                  width: '100%',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  borderColor: selectedSkills.length > 0 ? 'var(--primary)' : 'var(--color-silver)',
                  backgroundColor: selectedSkills.length > 0 ? 'var(--color-snow)' : '#FFFFFF',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <span
                  style={{
                    fontSize: '0.85rem',
                    color: selectedSkills.length > 0 ? 'var(--color-midnight)' : 'var(--color-secondary-text)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    fontWeight: selectedSkills.length > 0 ? 600 : 400,
                  }}
                >
                  {selectedSkills.length === 0
                    ? 'Select skills (Multi-select)...'
                    : selectedSkills.join(', ')}
                </span>
                <ChevronDown size={16} color="var(--color-secondary-text)" style={{ flexShrink: 0, marginLeft: '0.25rem' }} />
              </button>

              {/* Multi-select Dropdown Popover */}
              {isSkillDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    width: '100%',
                    minWidth: '280px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--color-silver)',
                    borderRadius: '8px',
                    boxShadow: '0 10px 25px rgba(23, 35, 61, 0.15)',
                    zIndex: 100,
                    padding: '0.65rem',
                  }}
                >
                  {/* Search inside skills dropdown */}
                  <div style={{ position: 'relative', marginBottom: '0.5rem' }}>
                    <Search
                      size={14}
                      style={{
                        position: 'absolute',
                        left: '0.6rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-secondary-text)',
                      }}
                    />
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search technical skills..."
                      value={skillSearchQuery}
                      onChange={(e) => setSkillSearchQuery(e.target.value)}
                      style={{
                        paddingLeft: '1.9rem',
                        paddingTop: '0.35rem',
                        paddingBottom: '0.35rem',
                        fontSize: '0.8rem',
                        height: 'auto',
                      }}
                      autoFocus
                    />
                  </div>

                  {/* Skills checkboxes list */}
                  <div
                    style={{
                      maxHeight: '200px',
                      overflowY: 'auto',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.25rem',
                      paddingRight: '0.25rem',
                    }}
                  >
                    {filteredDropdownSkills.length === 0 ? (
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-secondary-text)', padding: '0.5rem', textAlign: 'center' }}>
                        No skills match &quot;{skillSearchQuery}&quot;
                      </div>
                    ) : (
                      filteredDropdownSkills.map((sk) => {
                        const isChecked = selectedSkills.includes(sk);
                        return (
                          <label
                            key={sk}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              padding: '0.35rem 0.5rem',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              backgroundColor: isChecked ? 'var(--color-snow)' : 'transparent',
                              fontSize: '0.825rem',
                              color: isChecked ? 'var(--primary)' : 'var(--color-midnight)',
                              fontWeight: isChecked ? 600 : 400,
                              userSelect: 'none',
                            }}
                            onMouseEnter={(e) => {
                              if (!isChecked) e.currentTarget.style.backgroundColor = '#F8FAFC';
                            }}
                            onMouseLeave={(e) => {
                              if (!isChecked) e.currentTarget.style.backgroundColor = 'transparent';
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleSkill(sk)}
                              style={{
                                accentColor: 'var(--primary)',
                                cursor: 'pointer',
                              }}
                            />
                            <span>{sk}</span>
                          </label>
                        );
                      })
                    )}
                  </div>

                  {/* Dropdown Footer Actions */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '0.5rem',
                      paddingTop: '0.5rem',
                      borderTop: '1px solid #E5E9F2',
                      fontSize: '0.75rem',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSkills([])}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-secondary-text)',
                        cursor: 'pointer',
                        padding: 0,
                        textDecoration: 'underline',
                      }}
                    >
                      Clear Selection
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSkillDropdownOpen(false)}
                      className="btn btn-primary btn-sm"
                      style={{ padding: '0.2rem 0.65rem', fontSize: '0.75rem' }}
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Filter 3: Job Readiness Index (Predefined ranges + custom range) */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  color: 'var(--color-midnight)',
                  marginBottom: '0.45rem',
                }}
              >
                <Award size={15} color="var(--primary)" />
                <span>3. Job Readiness Index</span>
              </label>
              <select
                className="form-control form-select"
                value={jriOption}
                onChange={(e) => setJriOption(e.target.value)}
                style={{
                  width: '100%',
                  borderColor: jriOption !== 'all' ? 'var(--primary)' : 'var(--color-silver)',
                  backgroundColor: jriOption !== 'all' ? 'var(--color-snow)' : '#FFFFFF',
                  fontWeight: jriOption !== 'all' ? 600 : 400,
                }}
              >
                <option value="all">All Readiness Scores (0 - 100%)</option>
                <option value="top_tier">Top Tier Talent (≥90%)</option>
                <option value="high_readiness">High Readiness (≥80%)</option>
                <option value="placement_ready">Placement Ready (≥75%)</option>
                <option value="developing">Developing (50% - 74%)</option>
                <option value="needs_support">Needs Support (&lt;50%)</option>
                <option value="custom">Custom Percentage Range...</option>
              </select>

              {/* Custom Min / Max inputs when custom is selected */}
              {jriOption === 'custom' && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    marginTop: '0.45rem',
                  }}
                >
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Min %"
                    className="form-control"
                    value={customMinJri}
                    onChange={(e) => setCustomMinJri(e.target.value)}
                    style={{ fontSize: '0.8rem', padding: '0.35rem 0.5rem', height: 'auto' }}
                  />
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-secondary-text)' }}>to</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Max %"
                    className="form-control"
                    value={customMaxJri}
                    onChange={(e) => setCustomMaxJri(e.target.value)}
                    style={{ fontSize: '0.8rem', padding: '0.35rem 0.5rem', height: 'auto' }}
                  />
                </div>
              )}
            </div>

            {/* Filter 4: Verified Evidence */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  color: 'var(--color-midnight)',
                  marginBottom: '0.45rem',
                }}
              >
                <ShieldCheck size={15} color="var(--primary)" />
                <span>4. Verified Evidence</span>
              </label>
              <select
                className="form-control form-select"
                value={evidenceFilter}
                onChange={(e) => setEvidenceFilter(e.target.value)}
                style={{
                  width: '100%',
                  borderColor: evidenceFilter !== 'all' ? 'var(--primary)' : 'var(--color-silver)',
                  backgroundColor: evidenceFilter !== 'all' ? 'var(--color-snow)' : '#FFFFFF',
                  fontWeight: evidenceFilter !== 'all' ? 600 : 400,
                }}
              >
                <option value="all">All Evidence Types</option>
                <option value="projects">Verified Projects (Code Demonstrations)</option>
                <option value="certificates">Verified Certificates & Courses</option>
                <option value="internships">Verified Internships (Industry Proof)</option>
                <option value="any">Any Verified Evidence (At least 1 claim)</option>
              </select>
            </div>

            {/* Filter 5: Experience Level */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  color: 'var(--color-midnight)',
                  marginBottom: '0.45rem',
                }}
              >
                <GraduationCap size={15} color="var(--primary)" />
                <span>5. Experience Level</span>
              </label>
              <select
                className="form-control form-select"
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                style={{
                  width: '100%',
                  borderColor: experienceFilter !== 'all' ? 'var(--primary)' : 'var(--color-silver)',
                  backgroundColor: experienceFilter !== 'all' ? 'var(--color-snow)' : '#FFFFFF',
                  fontWeight: experienceFilter !== 'all' ? 600 : 400,
                }}
              >
                <option value="all">All Experience Levels</option>
                <option value="fresher">Fresher (Entry Level / Graduating)</option>
                <option value="internship">Internship Experience</option>
                <option value="project">Project Experience</option>
                <option value="experienced">Experienced Candidates</option>
              </select>
            </div>
          </div>

          {/* Quick Skill Suggestion Bar & Action Buttons */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginTop: '1.25rem',
              paddingTop: '1rem',
              borderTop: '1px solid #E5E9F2',
            }}
          >
            {/* Quick Popular Skills Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--color-secondary-text)', marginRight: '0.2rem' }}>
                Quick Skill Add:
              </span>
              {POPULAR_SKILLS.map((sk) => {
                const isSelected = selectedSkills.includes(sk);
                return (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => handleQuickSkillToggle(sk)}
                    style={{
                      border: isSelected ? '1px solid var(--primary)' : '1px solid var(--color-silver)',
                      backgroundColor: isSelected ? 'var(--primary)' : 'var(--color-snow)',
                      color: isSelected ? '#FFFFFF' : 'var(--color-midnight)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '9999px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    {sk}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons: Apply & Clear */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <button
                type="button"
                onClick={handleClearFilters}
                className="btn btn-secondary"
                style={{
                  gap: '0.4rem',
                  fontSize: '0.85rem',
                  padding: '0.55rem 0.95rem',
                  color: 'var(--color-midnight)',
                  borderColor: 'var(--color-silver)',
                }}
              >
                <RotateCcw size={15} />
                <span>Clear Filters</span>
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  gap: '0.4rem',
                  fontSize: '0.85rem',
                  padding: '0.55rem 1.25rem',
                  backgroundColor: 'var(--primary)',
                  borderColor: 'var(--primary)',
                }}
              >
                <Filter size={15} />
                <span>Apply Filters</span>
              </button>
            </div>
          </div>

          {/* Removable Active Filter Chips */}
          {hasActiveFilters && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap',
                marginTop: '1rem',
                paddingTop: '0.75rem',
                borderTop: '1px dashed #E2E8F0',
              }}
            >
              <span style={{ fontSize: '0.775rem', fontWeight: 600, color: 'var(--color-secondary-text)' }}>
                Active Filters:
              </span>
              {activeChips.map((chip) => (
                <span
                  key={chip.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    backgroundColor: 'var(--color-snow)',
                    color: 'var(--primary)',
                    border: '1px solid var(--primary-border)',
                    fontSize: '0.775rem',
                    fontWeight: 600,
                    padding: '0.25rem 0.65rem',
                    borderRadius: '9999px',
                  }}
                >
                  <span>{chip.label}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveChip(chip.type, chip.val)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      color: 'var(--primary)',
                    }}
                    title="Remove filter"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
              <button
                type="button"
                onClick={handleClearFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '0.75rem',
                  color: '#EF4444',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: '0.25rem 0.5rem',
                  textDecoration: 'underline',
                }}
              >
                Reset All
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Results Header / Match Counter */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.25rem',
          padding: '0 0.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: candidates.length > 0 ? '#16A34A' : '#EF4444',
            }}
          />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0, color: 'var(--color-midnight)' }}>
            Showing {candidates.length} {candidates.length === 1 ? 'Candidate' : 'Candidates'} Matching Criteria
          </h3>
        </div>
        <span style={{ fontSize: '0.825rem', color: 'var(--color-secondary-text)' }}>
          Total Database: {allCandidates.length || candidates.length} Passports
        </span>
      </div>

      {/* Candidates Grid or Professional Empty State */}
      {loading ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-secondary-text)' }}>
          <div style={{ display: 'inline-block', marginBottom: '1rem' }}>
            <SlidersHorizontal size={32} color="var(--primary)" style={{ animation: 'spin 2s linear infinite' }} />
          </div>
          <p style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>Filtering candidate skill passports...</p>
        </div>
      ) : candidates.length === 0 ? (
        /* Professional Empty State */
        <div
          className="card"
          style={{
            textAlign: 'center',
            padding: '3.75rem 2rem',
            backgroundColor: '#FFFFFF',
            border: '1px dashed var(--color-silver)',
            borderRadius: '12px',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-snow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem',
              border: '1px solid var(--primary-border)',
            }}
          >
            <FilterX size={30} color="var(--primary)" />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-midnight)', marginBottom: '0.5rem' }}>
            No Matching Candidate Passports Found
          </h3>
          <p
            style={{
              maxWidth: '520px',
              margin: '0 auto 1.5rem',
              fontSize: '0.9rem',
              color: 'var(--color-secondary-text)',
              lineHeight: 1.5,
            }}
          >
            No student profiles match your current combination of career role, technical skills, Job Readiness Index, verified evidence, and experience level.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
            <button
              onClick={handleClearFilters}
              className="btn btn-primary"
              style={{
                gap: '0.4rem',
                backgroundColor: 'var(--primary)',
                borderColor: 'var(--primary)',
                padding: '0.6rem 1.4rem',
              }}
            >
              <RotateCcw size={16} />
              <span>Reset All Filters</span>
            </button>
          </div>
        </div>
      ) : (
        /* Matching Candidates Grid */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
          {candidates.map((cand) => (
            <div
              key={cand.candidateId || cand.passportId}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.75rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--color-silver)',
                transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(36, 85, 214, 0.08)';
                e.currentTarget.style.borderColor = 'var(--primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--color-silver)';
              }}
            >
              <div>
                {/* Candidate Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        background: 'linear-gradient(135deg, #2455D6, #17233D)',
                        color: '#FFFFFF',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.1rem',
                        flexShrink: 0,
                      }}
                    >
                      {cand.avatar ? (
                        <img src={cand.avatar} alt={cand.fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        cand.fullName?.charAt(0) || 'S'
                      )}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0, color: 'var(--color-midnight)' }}>
                        {cand.fullName}
                      </h3>
                      <p style={{ fontSize: '0.825rem', color: 'var(--color-secondary-text)', margin: '2px 0 0' }}>
                        {cand.degree ? `${cand.degree} - ` : ''}
                        {cand.department} &bull; CGPA: <strong style={{ color: 'var(--color-midnight)' }}>{cand.cgpa}</strong>
                        {cand.rollNumber ? ` (${cand.rollNumber})` : ''}
                      </p>
                    </div>
                  </div>
                  <ReadinessTierBadge tier={cand.readinessTier} />
                </div>

                {/* Target Role & Experience Tags */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      backgroundColor: 'var(--color-snow)',
                      color: 'var(--primary)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px',
                      border: '1px solid var(--primary-border)',
                    }}
                  >
                    <Briefcase size={12} />
                    <span>Role: {cand.targetRole || 'Full Stack Developer'}</span>
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      backgroundColor: '#F1F5F9',
                      color: 'var(--color-midnight)',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '4px',
                      border: '1px solid var(--color-silver)',
                    }}
                  >
                    <GraduationCap size={12} />
                    <span>{cand.experienceLevel || 'Fresher'}</span>
                  </span>
                </div>

                {/* Readiness & Verified Evidence Metrics Bar */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '0.5rem',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-snow)',
                    marginBottom: '1rem',
                    textAlign: 'center',
                    border: '1px solid #E5EDFA',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-secondary-text)', fontWeight: 600 }}>JRI Index</div>
                    <div style={{ color: 'var(--primary)', fontSize: '1.05rem', fontWeight: 800 }}>
                      {cand.jobReadinessIndex}%
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-secondary-text)', fontWeight: 600 }}>Verified Skills</div>
                    <div style={{ color: '#16A34A', fontSize: '1.05rem', fontWeight: 800 }}>
                      {cand.verifiedSkillsCount || 0}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-secondary-text)', fontWeight: 600 }}>Projects</div>
                    <div style={{ color: '#D97706', fontSize: '1.05rem', fontWeight: 800 }}>
                      {cand.verifiedProjectsCount || 0}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-secondary-text)', fontWeight: 600 }}>Internships</div>
                    <div style={{ color: 'var(--color-midnight)', fontSize: '1.05rem', fontWeight: 800 }}>
                      {cand.verifiedInternshipsCount || 0}
                    </div>
                  </div>
                </div>

                {/* Key Skills Demonstration Pills */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.775rem', fontWeight: 700, color: 'var(--color-secondary-text)', marginBottom: '0.45rem' }}>
                    Key Verified / Demonstrated Skills:
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {(cand.skills || []).slice(0, 6).map((sk) => (
                      <span
                        key={sk.skillName}
                        className="badge badge-assessed"
                        style={{
                          fontSize: '0.75rem',
                          backgroundColor: 'var(--color-snow)',
                          color: 'var(--color-midnight)',
                          borderColor: 'var(--color-silver)',
                        }}
                      >
                        {sk.skillName}
                      </span>
                    ))}
                    {(cand.skills?.length || 0) > 6 && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-secondary-text)', alignSelf: 'center', fontWeight: 600 }}>
                        +{cand.skills.length - 6} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                <button
                  onClick={() => setSelectedCandidate(cand)}
                  className="btn btn-secondary btn-sm"
                  style={{
                    flex: 1,
                    gap: '0.4rem',
                    fontWeight: 600,
                    borderColor: 'var(--primary)',
                    color: 'var(--primary)',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-snow)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <ShieldCheck size={16} />
                  <span>Inspect Skill Passport Evidence</span>
                </button>
                <button
                  onClick={() => handleDeleteCandidate(cand.candidateId, cand.fullName)}
                  className="btn btn-secondary btn-sm"
                  title="Remove student account"
                  style={{ color: '#EF4444', borderColor: '#FCA5A5', padding: '0.4rem 0.75rem' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Candidate Passport Evidence Inspection Modal */}
      <Modal
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        title={selectedCandidate ? `${selectedCandidate.fullName} • Skill Passport Evidence` : 'Skill Passport'}
        maxWidth="750px"
      >
        {selectedCandidate && (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid #E5E9F2',
              }}
            >
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-midnight)' }}>
                  {selectedCandidate.department}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-secondary-text)', marginTop: '2px' }}>
                  Batch: {selectedCandidate.batch} &bull; CGPA: {selectedCandidate.cgpa} &bull; Target Role:{' '}
                  <strong style={{ color: 'var(--primary)' }}>{selectedCandidate.targetRole}</strong>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.45rem' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      backgroundColor: 'var(--color-snow)',
                      color: 'var(--primary)',
                      padding: '0.15rem 0.55rem',
                      borderRadius: '4px',
                      border: '1px solid var(--primary-border)',
                    }}
                  >
                    Experience: {selectedCandidate.experienceLevel || 'Fresher'}
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      backgroundColor: '#F1F5F9',
                      color: 'var(--color-midnight)',
                      padding: '0.15rem 0.55rem',
                      borderRadius: '4px',
                    }}
                  >
                    Verified Evidence: {selectedCandidate.totalVerifiedEvidence || 0} claims
                  </span>
                </div>
              </div>
              <ReadinessTierBadge tier={selectedCandidate.readinessTier} />
            </div>

            {/* Evidence Breakdown Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                marginBottom: '1.25rem',
                textAlign: 'center',
              }}
            >
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--color-snow)', borderRadius: '6px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary-text)' }}>Verified Projects</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#D97706' }}>
                  {selectedCandidate.verifiedProjectsCount || 0}
                </div>
              </div>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--color-snow)', borderRadius: '6px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary-text)' }}>Certifications</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#16A34A' }}>
                  {selectedCandidate.verifiedCertificatesCount || 0}
                </div>
              </div>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--color-snow)', borderRadius: '6px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary-text)' }}>Internships</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
                  {selectedCandidate.verifiedInternshipsCount || 0}
                </div>
              </div>
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-midnight)' }}>
              Audited Skill Claims ({selectedCandidate.skills?.length || 0})
            </h4>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
                maxHeight: '320px',
                overflowY: 'auto',
                marginBottom: '1.5rem',
                paddingRight: '0.25rem',
              }}
            >
              {selectedCandidate.skills?.map((sk) => (
                <div
                  key={sk.skillName}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '6px',
                    border: '1px solid var(--color-silver)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.925rem', color: 'var(--color-midnight)' }}>
                      {sk.skillName}
                    </div>
                    <div style={{ fontSize: '0.775rem', color: 'var(--color-secondary-text)' }}>
                      {sk.statusReason || 'Audited skill verification claim.'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {sk.assessmentScore != null && (
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#16A34A' }}>
                        Score: {sk.assessmentScore}%
                      </span>
                    )}
                    <SkillBadge status={sk.status} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => setSelectedCandidate(null)} className="btn btn-secondary">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
