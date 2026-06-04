'use client';

import { useState, useEffect, useCallback, FormEvent } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { AuthGuard } from '../../components/auth/AuthGuard';
import { graphqlQuery } from '../../lib/graphql/client';
import { GET_USER_PROFILE } from '../../lib/graphql/queries/profile';
import {
  UPDATE_PROFILE,
  ADD_SKILL,
  REMOVE_SKILL,
  ADD_LOCATION,
  REMOVE_LOCATION,
  ADD_SKIP_RULE,
  REMOVE_SKIP_RULE,
  CONNECT_PLATFORM,
} from '../../lib/graphql/mutations/profile';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  headline: string | null;
  expectedCTC: string | null;
  noticePeriod: string | null;
  skills: string[];
  locations: string[];
  profile: {
    id: string;
    experience: number;
    resumeUrl: string;
    resumeText: string;
    summary: string;
    education: unknown;
    skills: string[];
  };
  platformCredentials: Array<{
    id: string;
    platform: string;
    sessionActive: boolean;
    updatedAt: string;
  }>;
  skipRules: Array<{
    id: string;
    company: string;
    fuzzyMatch: boolean;
  }>;
}

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfilePageContent />
    </AuthGuard>
  );
}

function ProfilePageContent() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [name, setName] = useState('');
  const [headline, setHeadline] = useState('');
  const [expectedCTC, setExpectedCTC] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newSkipRule, setNewSkipRule] = useState('');

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const loadProfile = useCallback(async () => {
    try {
      const data = await graphqlQuery<{ getUserProfile: UserProfile }>(GET_USER_PROFILE);
      setProfile(data.getUserProfile);
      setName(data.getUserProfile.name);
      setHeadline(data.getUserProfile.headline || '');
      setExpectedCTC(data.getUserProfile.expectedCTC || '');
      setNoticePeriod(data.getUserProfile.noticePeriod || '30 days');
    } catch (error) {
      showToast('Failed to load profile', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await graphqlQuery(UPDATE_PROFILE, {
        input: {
          name,
          headline,
          expectedCTC,
          noticePeriod,
        },
      });
      showToast('Profile updated successfully');
      await loadProfile();
    } catch (error) {
      showToast('Failed to update profile', 'error');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleAddSkill = async (e: FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) {
      return;
    }

    try {
      setProfile((prev) =>
        prev ? { ...prev, skills: [...prev.skills, newSkill.trim()] } : prev
      );

      await graphqlQuery(ADD_SKILL, { skill: newSkill.trim() });
      setNewSkill('');
      showToast('Skill added');
      await loadProfile();
    } catch (error) {
      await loadProfile();
      showToast('Failed to add skill', 'error');
      console.error(error);
    }
  };

  const handleRemoveSkill = async (skill: string) => {
    try {
      setProfile((prev) =>
        prev ? { ...prev, skills: prev.skills.filter((s) => s !== skill) } : prev
      );

      await graphqlQuery(REMOVE_SKILL, { skill });
      showToast('Skill removed');
      await loadProfile();
    } catch (error) {
      await loadProfile();
      showToast('Failed to remove skill', 'error');
      console.error(error);
    }
  };

  const handleAddLocation = async (e: FormEvent) => {
    e.preventDefault();
    if (!newLocation.trim()) {
      return;
    }

    try {
      setProfile((prev) =>
        prev ? { ...prev, locations: [...prev.locations, newLocation.trim()] } : prev
      );

      await graphqlQuery(ADD_LOCATION, { location: newLocation.trim() });
      setNewLocation('');
      showToast('Location added');
      await loadProfile();
    } catch (error) {
      await loadProfile();
      showToast('Failed to add location', 'error');
      console.error(error);
    }
  };

  const handleRemoveLocation = async (location: string) => {
    try {
      setProfile((prev) =>
        prev ? { ...prev, locations: prev.locations.filter((l) => l !== location) } : prev
      );

      await graphqlQuery(REMOVE_LOCATION, { location });
      showToast('Location removed');
      await loadProfile();
    } catch (error) {
      await loadProfile();
      showToast('Failed to remove location', 'error');
      console.error(error);
    }
  };

  const handleAddSkipRule = async (e: FormEvent) => {
    e.preventDefault();
    if (!newSkipRule.trim()) {
      return;
    }

    try {
      const tempRule = { id: 'temp', company: newSkipRule.trim(), fuzzyMatch: false };
      setProfile((prev) =>
        prev ? { ...prev, skipRules: [...prev.skipRules, tempRule] } : prev
      );

      await graphqlQuery(ADD_SKIP_RULE, {
        input: { company: newSkipRule.trim(), fuzzyMatch: false },
      });
      setNewSkipRule('');
      showToast('Skip rule added');
      await loadProfile();
    } catch (error) {
      await loadProfile();
      showToast('Failed to add skip rule', 'error');
      console.error(error);
    }
  };

  const handleRemoveSkipRule = async (ruleId: string) => {
    try {
      setProfile((prev) =>
        prev ? { ...prev, skipRules: prev.skipRules.filter((r) => r.id !== ruleId) } : prev
      );

      await graphqlQuery(REMOVE_SKIP_RULE, { ruleId });
      showToast('Skip rule removed');
      await loadProfile();
    } catch (error) {
      await loadProfile();
      showToast('Failed to remove skip rule', 'error');
      console.error(error);
    }
  };

  const handleConnectPlatform = async (platform: string) => {
    try {
      await graphqlQuery(CONNECT_PLATFORM, {
        input: { platform, credentials: 'placeholder' },
      });
      showToast(`${platform} connected`);
      await loadProfile();
    } catch (error) {
      showToast(`Failed to connect ${platform}`, 'error');
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '240px 1fr',
          minHeight: '100vh',
          background: '#f9fafb',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        <Sidebar />
        <main style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '16px', color: '#6b7280' }}>Loading profile...</div>
        </main>
      </div>
    );
  }

  if (!profile) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '240px 1fr',
          minHeight: '100vh',
          background: '#f9fafb',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        <Sidebar />
        <main style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '16px', color: '#ef4444' }}>Failed to load profile</div>
        </main>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '240px 1fr',
        minHeight: '100vh',
        background: '#f9fafb',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      <Sidebar />

      <main
        style={{
          padding: '32px',
        }}
      >
        {/* Toast Notification */}
        {toast && (
          <div
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              background: toast.type === 'success' ? '#10b981' : '#ef4444',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              zIndex: 1000,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            }}
          >
            {toast.message}
          </div>
        )}

        {/* Header */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '32px',
          }}
        >
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 600,
              color: '#111827',
              margin: 0,
            }}
          >
            Profile &amp; Settings
          </h1>
          <button
            onClick={handleSaveProfile}
            disabled={saving}
            style={{
              background: saving ? '#9ca3af' : '#6366f1',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: saving ? 'not-allowed' : 'pointer',
            }}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </header>

        {/* Two Column Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '24px',
          }}
          className="profile-grid"
        >
          {/* Left Column */}
          <div>
            {/* Parsed Profile Section */}
            <section
              style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '24px',
                marginBottom: '24px',
              }}
            >
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '16px',
                }}
              >
                Parsed Profile
              </h2>

              <div style={{ marginBottom: '16px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 500,
                    marginBottom: '8px',
                    color: '#374151',
                  }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 500,
                    marginBottom: '8px',
                    color: '#374151',
                  }}
                >
                  Current Headline
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ marginTop: '24px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 500,
                    marginBottom: '8px',
                    color: '#374151',
                  }}
                >
                  Parsed Skills{' '}
                  <span
                    style={{
                      color: '#10b981',
                      fontWeight: 400,
                      fontSize: '12px',
                      marginLeft: '8px',
                    }}
                  >
                    High Confidence
                  </span>
                </label>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginTop: '8px',
                  }}
                >
                  {profile.skills.map((skill) => (
                    <div
                      key={skill}
                      style={{
                        background: '#f9fafb',
                        border: '1px solid #e5e7eb',
                        padding: '4px 12px',
                        borderRadius: '100px',
                        fontSize: '13px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {skill}
                      <button
                        onClick={() => handleRemoveSkill(skill)}
                        style={{
                          padding: 0,
                          background: 'none',
                          color: '#9ca3af',
                          border: 'none',
                          fontSize: '16px',
                          display: 'flex',
                          cursor: 'pointer',
                          lineHeight: 1,
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddSkill} style={{ marginTop: '8px' }}>
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add skill..."
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '1px dashed #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '13px',
                      boxSizing: 'border-box',
                    }}
                  />
                </form>
              </div>

              <div style={{ marginTop: '16px' }}>
                <button
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    color: '#374151',
                  }}
                >
                  Re-parse from new Resume
                </button>
              </div>
            </section>

            {/* Job Preferences Section */}
            <section
              style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '24px',
              }}
            >
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '16px',
                }}
              >
                Job Preferences
              </h2>

              <div style={{ marginBottom: '16px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 500,
                    marginBottom: '8px',
                    color: '#374151',
                  }}
                >
                  Target Locations
                </label>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '8px',
                  }}
                >
                  {profile.locations.map((location) => (
                    <div
                      key={location}
                      style={{
                        background: '#f9fafb',
                        border: '1px solid #e5e7eb',
                        padding: '4px 12px',
                        borderRadius: '100px',
                        fontSize: '13px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {location}
                      <button
                        onClick={() => handleRemoveLocation(location)}
                        style={{
                          padding: 0,
                          background: 'none',
                          color: '#9ca3af',
                          border: 'none',
                          fontSize: '16px',
                          display: 'flex',
                          cursor: 'pointer',
                          lineHeight: 1,
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddLocation}>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Add location..."
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </form>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  marginTop: '16px',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '14px',
                      fontWeight: 500,
                      marginBottom: '8px',
                      color: '#374151',
                    }}
                  >
                    Expected CTC (LPA)
                  </label>
                  <input
                    type="text"
                    value={expectedCTC}
                    onChange={(e) => setExpectedCTC(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '14px',
                      fontWeight: 500,
                      marginBottom: '8px',
                      color: '#374151',
                    }}
                  >
                    Notice Period
                  </label>
                  <select
                    value={noticePeriod}
                    onChange={(e) => setNoticePeriod(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: 'white',
                      boxSizing: 'border-box',
                    }}
                  >
                    <option>Immediate</option>
                    <option>30 days</option>
                    <option>60 days</option>
                    <option>90 days</option>
                  </select>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div>
            {/* Skip-List Guardian Section */}
            <section
              style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '24px',
                marginBottom: '24px',
              }}
            >
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '8px',
                }}
              >
                Skip-List Guardian
              </h2>
              <p
                style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  marginBottom: '16px',
                }}
              >
                Agents will never apply to these companies.
              </p>

              <div style={{ marginBottom: '16px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 500,
                    marginBottom: '8px',
                    color: '#374151',
                  }}
                >
                  Skip Rules
                </label>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '8px',
                  }}
                >
                  {profile.skipRules.map((rule) => (
                    <div
                      key={rule.id}
                      style={{
                        background: '#f9fafb',
                        border: '1px solid #e5e7eb',
                        padding: '4px 12px',
                        borderRadius: '100px',
                        fontSize: '13px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {rule.company} {rule.fuzzyMatch && '(fuzzy)'}
                      <button
                        onClick={() => handleRemoveSkipRule(rule.id)}
                        style={{
                          padding: 0,
                          background: 'none',
                          color: '#9ca3af',
                          border: 'none',
                          fontSize: '16px',
                          display: 'flex',
                          cursor: 'pointer',
                          lineHeight: 1,
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddSkipRule}>
                  <input
                    type="text"
                    value={newSkipRule}
                    onChange={(e) => setNewSkipRule(e.target.value)}
                    placeholder="Add company to skip..."
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </form>
              </div>
            </section>

            {/* Credential Vault Section */}
            <section
              style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '24px',
              }}
            >
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '8px',
                }}
              >
                Credential Vault
              </h2>
              <p
                style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  marginBottom: '16px',
                }}
              >
                AES-256 encrypted. Used by Agent 6 to authenticate.
              </p>

              {[
                { name: 'LinkedIn', icon: 'in', bg: '#0A66C2' },
                { name: 'Naukri.com', icon: 'N', bg: '#111111' },
                { name: 'Indeed India', icon: 'I', bg: '#003A9B' },
              ].map((platform) => {
                const credential = profile.platformCredentials.find(
                  (c) => c.platform === platform.name
                );
                const isConnected = credential?.sessionActive;

                return (
                  <div
                    key={platform.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      marginBottom: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div
                        style={{
                          background: platform.bg,
                          color: 'white',
                          width: '32px',
                          height: '32px',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: '14px',
                        }}
                      >
                        {platform.icon}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: '14px', marginBottom: '2px' }}>
                          {platform.name}
                        </div>
                        <div
                          style={{
                            fontSize: '12px',
                            color: isConnected ? '#10b981' : '#9ca3af',
                          }}
                        >
                          {isConnected ? 'Connected • Session Active' : 'Not Connected'}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleConnectPlatform(platform.name)}
                      style={{
                        padding: '6px 12px',
                        background: isConnected ? '#ffffff' : '#6366f1',
                        color: isConnected ? '#374151' : 'white',
                        border: isConnected ? '1px solid #e5e7eb' : 'none',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: 500,
                        cursor: 'pointer',
                      }}
                    >
                      {isConnected ? 'Update' : 'Connect'}
                    </button>
                  </div>
                );
              })}
            </section>
          </div>
        </div>

        <style jsx>{`
          @media (max-width: 768px) {
            .profile-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </main>
    </div>
  );
}
