import React, { useState, useEffect } from 'react';
import {
  Compass,
  CheckCircle,
  Circle,
  Clock,
  Sparkles,
  Target,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Code2,
  CheckSquare,
  Square,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Award,
  Layers,
  Filter,
  Check
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const ROLE_OPTIONS = [
  { value: 'Full Stack Developer', label: 'Full Stack Developer (19 Stages)' },
  { value: 'Frontend Developer', label: 'Frontend Developer' },
  { value: 'Backend Developer', label: 'Backend Developer' },
  { value: 'Java Developer', label: 'Java Developer' },
  { value: 'Python Developer', label: 'Python Developer' },
  { value: 'Data Analyst', label: 'Data Analyst' },
  { value: 'AI Engineer', label: 'AI Engineer' },
  { value: 'Cloud Engineer', label: 'Cloud Engineer' },
  { value: 'UI/UX Designer', label: 'UI/UX Designer' },
  { value: 'AI & Machine Learning Specialist', label: 'AI & Machine Learning Specialist' }
];

export const RoadmapPage = () => {
  const { profile } = useAuth();
  const [selectedRole, setSelectedRole] = useState(profile?.targetRole || 'Full Stack Developer');
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'in_progress', 'completed'
  const [expandedStages, setExpandedStages] = useState({});
  const [localProgress, setLocalProgress] = useState({});

  const fetchRoadmap = async (role) => {
    setLoading(true);
    try {
      const res = await api.get(`/students/me/roadmap?role=${encodeURIComponent(role)}`);
      if (res.data.success && res.data.roadmap) {
        setRoadmap(res.data.roadmap);
        // Initialize local completed steps from response
        const progressMap = {};
        (res.data.roadmap.stages || []).forEach((st, idx) => {
          const stageKey = `stage_${st.stageNumber || idx + 1}`;
          progressMap[stageKey] = {
            completed: st.isCompleted || false,
            completedSteps: st.completedSteps || []
          };
        });
        setLocalProgress(progressMap);
      }
    } catch (err) {
      console.error('Failed to fetch career roadmap:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap(selectedRole);
  }, [selectedRole]);

  const toggleStageExpand = (stageNum) => {
    setExpandedStages((prev) => ({
      ...prev,
      [stageNum]: !prev[stageNum]
    }));
  };

  const expandAll = () => {
    if (!roadmap?.stages) return;
    const allExp = {};
    roadmap.stages.forEach((st) => {
      allExp[st.stageNumber] = true;
    });
    setExpandedStages(allExp);
  };

  const collapseAll = () => {
    setExpandedStages({});
  };

  const handleToggleStep = async (stageNumber, stepIdx) => {
    const stageKey = `stage_${stageNumber}`;
    const currentStageProg = localProgress[stageKey] || { completed: false, completedSteps: [] };
    const isStepDone = currentStageProg.completedSteps.includes(stepIdx);
    const updatedSteps = isStepDone
      ? currentStageProg.completedSteps.filter((i) => i !== stepIdx)
      : [...currentStageProg.completedSteps, stepIdx];

    const currentStage = (roadmap?.stages || []).find((s) => s.stageNumber === stageNumber);
    const totalStepsInStage = currentStage?.recommendedActions?.length || 1;
    const autoStageCompleted = updatedSteps.length === totalStepsInStage;

    const newLocalProgress = {
      ...localProgress,
      [stageKey]: {
        completed: autoStageCompleted || currentStageProg.completed,
        completedSteps: updatedSteps
      }
    };
    setLocalProgress(newLocalProgress);

    // Save to backend
    try {
      await api.post('/students/me/roadmap/progress', {
        roleSlug: roadmap?.roleSlug || 'full-stack-developer',
        stageId: stageKey,
        stepIndex: stepIdx,
        stepCompleted: !isStepDone,
        stageCompleted: autoStageCompleted
      });
    } catch (err) {
      console.warn('Could not sync roadmap step progress with server:', err.message);
    }
  };

  const handleToggleStageCompletion = async (stageNumber) => {
    const stageKey = `stage_${stageNumber}`;
    const current = localProgress[stageKey]?.completed || false;
    const newStatus = !current;

    const newLocalProgress = {
      ...localProgress,
      [stageKey]: {
        ...localProgress[stageKey],
        completed: newStatus
      }
    };
    setLocalProgress(newLocalProgress);

    try {
      await api.post('/students/me/roadmap/progress', {
        roleSlug: roadmap?.roleSlug || 'full-stack-developer',
        stageId: stageKey,
        stageCompleted: newStatus
      });
    } catch (err) {
      console.warn('Could not sync stage completion with server:', err.message);
    }
  };

  // Filter stages based on active filter
  const displayedStages = (roadmap?.stages || []).filter((stage) => {
    const stageKey = `stage_${stage.stageNumber}`;
    const isCompleted = localProgress[stageKey]?.completed || stage.isCompleted;

    if (activeFilter === 'completed') return isCompleted;
    if (activeFilter === 'in_progress') return !isCompleted;
    return true;
  });

  const stagesCount = roadmap?.stages?.length || 0;
  const completedCount = (roadmap?.stages || []).filter((s) => {
    const stageKey = `stage_${s.stageNumber}`;
    return localProgress[stageKey]?.completed || s.isCompleted;
  }).length;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '3rem' }}>
      {/* 1. TOP HEADER & ROLE SELECTOR CARD */}
      <div
        className="card"
        style={{
          marginBottom: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem',
          borderTop: '4px solid #2455D6',
          backgroundColor: '#FFFFFF',
          borderColor: '#BFC7D5'
        }}
      >
        <div style={{ maxWidth: '640px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#2455D6',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginBottom: '0.4rem',
            }}
          >
            <Compass size={16} /> Dynamic Role-Based Skill &amp; Technology Roadmap
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0 0 0.4rem 0', color: '#17233D' }}>
            Personalized Career Roadmap
          </h1>
          <p style={{ color: '#55657E', fontSize: '0.925rem', margin: 0, lineHeight: 1.5 }}>
            Structured learning trajectory tailored to your current verified skill profile and selected career destination.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: '280px' }}>
          <label style={{ fontSize: '0.825rem', fontWeight: 700, color: '#17233D', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
            Selected Career Role:
          </label>
          <div style={{ position: 'relative' }}>
            <select
              className="form-control form-select"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              style={{
                width: '100%',
                fontWeight: 600,
                color: '#17233D',
                borderColor: '#BFC7D5',
                padding: '0.65rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                backgroundColor: '#F5F8FF'
              }}
            >
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div
          className="card"
          style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            color: '#55657E',
            backgroundColor: '#FFFFFF',
            borderColor: '#BFC7D5'
          }}
        >
          <Compass size={36} color="#2455D6" className="animate-spin" style={{ margin: '0 auto 1rem auto' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#17233D' }}>
            Generating Role-Based Skill Roadmap for {selectedRole}...
          </div>
          <div style={{ fontSize: '0.875rem', marginTop: '0.4rem' }}>
            Auditing current verified competencies, missing prerequisites, and stage milestones.
          </div>
        </div>
      ) : (
        <>
          {/* 2. DYNAMIC SKILL RECOMMENDATIONS & READINESS OVERVIEW (PART 3) */}
          <div
            className="card"
            style={{
              marginBottom: '1.5rem',
              backgroundColor: '#FFFFFF',
              borderColor: '#BFC7D5',
              padding: '1.5rem'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'stretch' }}>
              {/* Readiness & Progress Card */}
              <div
                style={{
                  padding: '1.25rem',
                  backgroundColor: '#F5F8FF',
                  borderRadius: '10px',
                  border: '1px solid #BFC7D5',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#55657E', letterSpacing: '0.04em' }}>
                      Role Benchmark Readiness
                    </span>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#2455D6' }}>
                      {roadmap?.readinessPercentage ?? 0}%
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div style={{ height: '8px', width: '100%', backgroundColor: '#E2E8F0', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.75rem' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${roadmap?.readinessPercentage ?? 0}%`,
                        backgroundColor: '#2455D6',
                        borderRadius: '4px',
                        transition: 'width 0.4s ease'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: '#55657E' }}>
                    <span>Stages Completed:</span>
                    <strong style={{ color: '#17233D' }}>
                      {completedCount} of {stagesCount} Stages
                    </strong>
                  </div>
                </div>

                <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid #E2E8F0', fontSize: '0.825rem', color: '#55657E' }}>
                  Target Duration: <strong style={{ color: '#17233D' }}>{roadmap?.estimatedDuration || '6-9 Months'}</strong>
                </div>
              </div>

              {/* Next Recommended Skill Highlight Card */}
              <div
                style={{
                  padding: '1.25rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '10px',
                  border: '2px solid #2455D6',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 12px rgba(36, 85, 214, 0.08)'
                }}
              >
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#2455D6', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.4rem' }}>
                    <Sparkles size={14} /> Next Recommended Skill
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#17233D', margin: '0.2rem 0' }}>
                    {roadmap?.nextRecommendedSkill?.skill || 'TypeScript'}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#55657E', margin: '0.25rem 0 0 0' }}>
                    Identified prerequisite for {roadmap?.nextRecommendedSkill?.stageTitle || 'next milestone'}. Completing this will elevate your overall job readiness.
                  </p>
                </div>

                <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.75rem', backgroundColor: '#F5F8FF', color: '#2455D6', fontWeight: 700, padding: '0.25rem 0.65rem', borderRadius: '4px', border: '1px solid #BFC7D5' }}>
                    High Priority Gap
                  </span>
                  <Link
                    to="/student/assessment"
                    style={{
                      fontSize: '0.75rem',
                      color: '#2455D6',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                      marginLeft: 'auto',
                      textDecoration: 'none'
                    }}
                  >
                    Take Skill Assessment <ArrowRight size={12} />
                  </Link>
                </div>
              </div>

              {/* Verified Competencies & Gaps Breakdown */}
              <div
                style={{
                  padding: '1.25rem',
                  backgroundColor: '#F5F8FF',
                  borderRadius: '10px',
                  border: '1px solid #BFC7D5',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#55657E', letterSpacing: '0.04em', marginBottom: '0.5rem' }}>
                    Verified Competencies ({roadmap?.masteredSkills?.length || 0})
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', maxHeight: '72px', overflowY: 'auto' }}>
                    {roadmap?.masteredSkills?.length > 0 ? (
                      roadmap.masteredSkills.map((m, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                            backgroundColor: '#DCFCE7',
                            color: '#166534',
                            border: '1px solid #86EFAC',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <Check size={11} /> {m.skill}
                        </span>
                      ))
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: '#55657E', fontStyle: 'italic' }}>
                        No skills claimed yet. Verify skills through assessments.
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#55657E', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
                    Remaining Target Skills ({roadmap?.missingSkills?.length || 0})
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', maxHeight: '50px', overflowY: 'auto' }}>
                    {(roadmap?.missingSkills || []).slice(0, 6).map((ms, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.725rem',
                          fontWeight: 500,
                          padding: '0.15rem 0.45rem',
                          borderRadius: '4px',
                          backgroundColor: '#FFFFFF',
                          color: '#55657E',
                          border: '1px solid #BFC7D5'
                        }}
                      >
                        {ms.skill}
                      </span>
                    ))}
                    {(roadmap?.missingSkills?.length || 0) > 6 && (
                      <span style={{ fontSize: '0.725rem', color: '#2455D6', fontWeight: 600, padding: '0.15rem 0.35rem' }}>
                        +{roadmap.missingSkills.length - 6} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. CONTROLS & FILTER TABS */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.25rem'
            }}
          >
            <div style={{ display: 'inline-flex', gap: '0.5rem', backgroundColor: '#FFFFFF', padding: '0.3rem', borderRadius: '8px', border: '1px solid #BFC7D5' }}>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                style={{
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: activeFilter === 'all' ? '#2455D6' : 'transparent',
                  color: activeFilter === 'all' ? '#FFFFFF' : '#17233D',
                  transition: 'all 0.2s'
                }}
              >
                All Stages ({stagesCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('in_progress')}
                style={{
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: activeFilter === 'in_progress' ? '#2455D6' : 'transparent',
                  color: activeFilter === 'in_progress' ? '#FFFFFF' : '#17233D',
                  transition: 'all 0.2s'
                }}
              >
                In Progress ({stagesCount - completedCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('completed')}
                style={{
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: activeFilter === 'completed' ? '#2455D6' : 'transparent',
                  color: activeFilter === 'completed' ? '#FFFFFF' : '#17233D',
                  transition: 'all 0.2s'
                }}
              >
                Completed ({completedCount})
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={expandAll}
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  backgroundColor: '#FFFFFF',
                  color: '#17233D',
                  border: '1px solid #BFC7D5',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Expand All Resources
              </button>
              <button
                type="button"
                onClick={collapseAll}
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  backgroundColor: '#FFFFFF',
                  color: '#55657E',
                  border: '1px solid #BFC7D5',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* 4. STRUCTURED ROADMAP STAGES CARDS (MATCHING REFERENCE UI) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {displayedStages.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '3rem', color: '#55657E', backgroundColor: '#FFFFFF', borderColor: '#BFC7D5' }}>
                No stages match the selected filter.
              </div>
            ) : (
              displayedStages.map((stage) => {
                const stageNum = stage.stageNumber;
                const stageKey = `stage_${stageNum}`;
                const isStageCompleted = localProgress[stageKey]?.completed || stage.isCompleted;
                const completedStepsList = localProgress[stageKey]?.completedSteps || stage.completedSteps || [];
                const isExpanded = !!expandedStages[stageNum];

                // Left border accent color
                const borderAccent = isStageCompleted
                  ? '#16a34a'
                  : stageNum === 1
                  ? '#2455D6'
                  : stageNum === 2
                  ? '#2455D6'
                  : '#BFC7D5';

                return (
                  <div
                    key={stageNum}
                    className="card"
                    style={{
                      borderLeft: `6px solid ${borderAccent}`,
                      position: 'relative',
                      backgroundColor: '#FFFFFF',
                      borderColor: '#BFC7D5',
                      padding: '1.5rem 1.75rem',
                      boxShadow: '0 2px 8px rgba(23, 35, 61, 0.04)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {/* Header Row: Badge, Title & Duration */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '260px' }}>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: isStageCompleted ? '#DCFCE7' : '#EBF0FF',
                            color: isStageCompleted ? '#166534' : '#2455D6',
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.95rem',
                            flexShrink: 0,
                            border: `1.5px solid ${isStageCompleted ? '#86EFAC' : '#2455D6'}`
                          }}
                        >
                          {isStageCompleted ? <Check size={18} strokeWidth={3} /> : stageNum}
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: '1.25rem',
                              fontWeight: 800,
                              margin: 0,
                              color: '#17233D',
                              textDecoration: isStageCompleted ? 'line-through' : 'none',
                              opacity: isStageCompleted ? 0.8 : 1
                            }}
                          >
                            {stage.stage}
                          </h3>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.825rem',
                            color: '#55657E',
                            fontWeight: 600,
                            backgroundColor: '#F5F8FF',
                            padding: '0.35rem 0.75rem',
                            borderRadius: '999px',
                            border: '1px solid #BFC7D5'
                          }}
                        >
                          <Clock size={13} color="#2455D6" /> {stage.estimatedDuration || '3 Weeks'}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleToggleStageCompletion(stageNum)}
                          title={isStageCompleted ? 'Mark Stage Incomplete' : 'Mark Entire Stage Completed'}
                          style={{
                            padding: '0.35rem 0.75rem',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            borderRadius: '6px',
                            border: `1px solid ${isStageCompleted ? '#86EFAC' : '#BFC7D5'}`,
                            backgroundColor: isStageCompleted ? '#DCFCE7' : '#FFFFFF',
                            color: isStageCompleted ? '#166534' : '#55657E',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          {isStageCompleted ? <Check size={13} /> : null}
                          {isStageCompleted ? 'Stage Completed' : 'Mark Done'}
                        </button>
                      </div>
                    </div>

                    {/* Stage Description */}
                    <p
                      style={{
                        color: '#55657E',
                        fontSize: '0.925rem',
                        marginBottom: '1.25rem',
                        lineHeight: 1.6,
                        marginRight: '1rem'
                      }}
                    >
                      {stage.description}
                    </p>

                    {/* TARGET COMPETENCIES TO DEMONSTRATE (EXACT FORMAT FROM REFERENCE) */}
                    <div style={{ marginBottom: '1.25rem' }}>
                      <div
                        style={{
                          fontSize: '0.775rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          color: '#55657E',
                          marginBottom: '0.5rem',
                          letterSpacing: '0.04em',
                        }}
                      >
                        TARGET COMPETENCIES TO DEMONSTRATE
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {stage.targetSkills?.map((skill) => {
                          const isMastered = (roadmap?.masteredSkills || []).some(
                            (m) => m.skill.toLowerCase() === skill.toLowerCase()
                          );
                          return (
                            <span
                              key={skill}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                                padding: '0.3rem 0.75rem',
                                borderRadius: '999px',
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                backgroundColor: isMastered ? '#EBF0FF' : '#F5F8FF',
                                color: isMastered ? '#2455D6' : '#17233D',
                                border: `1px solid ${isMastered ? '#2455D6' : '#BFC7D5'}`
                              }}
                            >
                              {isMastered && <Check size={12} color="#2455D6" />}
                              {skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* ACTIONABLE STEPS (WITH INTERACTIVE COMPLETION CHECKMARKS) */}
                    <div style={{ marginBottom: '1rem' }}>
                      <div
                        style={{
                          fontSize: '0.775rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          color: '#55657E',
                          marginBottom: '0.65rem',
                          letterSpacing: '0.04em',
                        }}
                      >
                        ACTIONABLE STEPS
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {stage.recommendedActions?.map((act, aIdx) => {
                          const isStepCompleted = completedStepsList.includes(aIdx);
                          return (
                            <div
                              key={aIdx}
                              onClick={() => handleToggleStep(stageNum, aIdx)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.65rem',
                                fontSize: '0.875rem',
                                color: isStepCompleted ? '#55657E' : '#17233D',
                                textDecoration: isStepCompleted ? 'line-through' : 'none',
                                cursor: 'pointer',
                                padding: '0.35rem 0.5rem',
                                borderRadius: '6px',
                                transition: 'background-color 0.15s',
                                userSelect: 'none'
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F5F8FF')}
                              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                            >
                              {isStepCompleted ? (
                                <CheckCircle size={18} color="#16a34a" style={{ flexShrink: 0 }} />
                              ) : (
                                <Circle size={18} color="#BFC7D5" style={{ flexShrink: 0 }} />
                              )}
                              <span>{act}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* EXPANDABLE RESOURCES & CURATED CURRICULUM DRAWER (PART 4 REQUIREMENTS) */}
                    <div style={{ marginTop: '1.25rem', paddingTop: '0.85rem', borderTop: '1px solid #E2E8F0' }}>
                      <button
                        type="button"
                        onClick={() => toggleStageExpand(stageNum)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.825rem',
                          fontWeight: 700,
                          color: '#2455D6',
                          backgroundColor: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: 0
                        }}
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp size={16} /> Hide Study Materials &amp; Course Links
                          </>
                        ) : (
                          <>
                            <ChevronDown size={16} /> View Free Courses, Study Materials &amp; Projects ({stage.freeCourses?.length || 0} Courses)
                          </>
                        )}
                      </button>

                      {isExpanded && (
                        <div
                          style={{
                            marginTop: '1rem',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '1.25rem',
                            backgroundColor: '#F5F8FF',
                            padding: '1.25rem',
                            borderRadius: '8px',
                            border: '1px solid #BFC7D5'
                          }}
                        >
                          {/* Learning Objectives */}
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 800, color: '#17233D', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                              <Target size={14} color="#2455D6" /> Learning Objectives
                            </div>
                            <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: '#55657E', lineHeight: 1.5 }}>
                              {stage.learningObjectives?.map((obj, oIdx) => (
                                <li key={oIdx} style={{ marginBottom: '0.35rem' }}>
                                  {obj}
                                </li>
                              ))}
                            </ul>

                            {/* Practical Mini Projects */}
                            {stage.miniProjects?.length > 0 && (
                              <div style={{ marginTop: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 800, color: '#17233D', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                                  <Code2 size={14} color="#2455D6" /> Hands-on Mini Project
                                </div>
                                {stage.miniProjects.map((p, pIdx) => (
                                  <div key={pIdx} style={{ fontSize: '0.825rem', backgroundColor: '#FFFFFF', padding: '0.5rem 0.75rem', borderRadius: '6px', border: '1px solid #BFC7D5', marginBottom: '0.35rem' }}>
                                    <strong style={{ color: '#17233D' }}>{p.title}:</strong> <span style={{ color: '#55657E' }}>{p.description}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Free Courses & Study Materials */}
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 800, color: '#17233D', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                              <GraduationCap size={14} color="#2455D6" /> Verified Free Courses
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                              {stage.freeCourses?.map((fc, fIdx) => (
                                <a
                                  key={fIdx}
                                  href={fc.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '0.5rem 0.75rem',
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: '6px',
                                    border: '1px solid #BFC7D5',
                                    textDecoration: 'none',
                                    fontSize: '0.825rem',
                                    color: '#17233D',
                                    transition: 'border-color 0.2s'
                                  }}
                                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#2455D6')}
                                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#BFC7D5')}
                                >
                                  <div>
                                    <div style={{ fontWeight: 700, color: '#2455D6' }}>{fc.title}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#55657E' }}>
                                      {fc.provider} {fc.duration ? `• ${fc.duration}` : ''}
                                    </div>
                                  </div>
                                  <ExternalLink size={13} color="#2455D6" style={{ flexShrink: 0 }} />
                                </a>
                              ))}
                            </div>

                            {/* Study Materials & Documentation */}
                            <div style={{ marginTop: '0.85rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 800, color: '#17233D', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                                <BookOpen size={14} color="#2455D6" /> Documentation &amp; Study Guides
                              </div>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                {stage.studyMaterials?.map((sm, sIdx) => (
                                  <a
                                    key={sIdx}
                                    href={sm.url || '#'}
                                    target={sm.url ? '_blank' : '_self'}
                                    rel="noopener noreferrer"
                                    style={{
                                      fontSize: '0.8rem',
                                      color: '#2455D6',
                                      textDecoration: 'none',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.3rem'
                                    }}
                                  >
                                    <ArrowRight size={11} /> {sm.title}
                                  </a>
                                ))}
                              </div>
                            </div>

                            {/* Stage Assessment Callout */}
                            {stage.assessment && (
                              <div style={{ marginTop: '0.85rem', paddingTop: '0.65rem', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ fontSize: '0.775rem', color: '#55657E' }}>
                                  Stage Assessment: <strong style={{ color: '#17233D' }}>{stage.assessment}</strong>
                                </div>
                                <Link
                                  to="/student/assessment"
                                  style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    color: '#FFFFFF',
                                    backgroundColor: '#2455D6',
                                    padding: '0.3rem 0.65rem',
                                    borderRadius: '4px',
                                    textDecoration: 'none'
                                  }}
                                >
                                  Take Test
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default RoadmapPage;
