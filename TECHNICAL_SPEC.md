# Shh.secrets - Technical Specification Document

**Version:** 1.0  
**Date:** November 16, 2025  
**Prepared by:** Principal Engineer  
**For:** Senior Engineering Team

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Architecture](#system-architecture)
3. [Data Model](#data-model)
4. [API Endpoints](#api-endpoints)
5. [Feature Breakdown](#feature-breakdown)
6. [Security Architecture](#security-architecture)
7. [Implementation Plan](#implementation-plan)
8. [Technology Stack](#technology-stack)

---

## Executive Summary

**Product Name:** Shh.secrets  
**Domain:** shh.secrets

**Core Value Proposition:**  
A secure API key management and rotation platform for startup founders who need to safely share environment variables with contractors and trial engineers without exposing raw secrets, while automatically rotating keys to maintain security.

**Key Innovation:**  
Device-specific encrypted links that use email hashing combined with server-side secrets to deliver environment variables without ever exposing them to the client. Automated key rotation via Browserbase API integration with breach detection capabilities.

---

## System Architecture

### High-Level Architecture

**Type:** Monolithic with serverless functions (JAMstack + Edge Functions)

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  (Next.js 15 - React Server Components + Client Components) │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                      Edge Functions                          │
│     (Vercel Edge Runtime - Geographically Distributed)       │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                    Supabase Backend                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ PostgreSQL DB│  │ Auth Service │  │ Storage (S3) │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐                       │
│  │ Edge Functions│  │  Realtime    │                       │
│  └──────────────┘  └──────────────┘                       │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   External Services                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Browserbase  │  │  Stripe API  │  │  OpenAI API  │     │
│  │ (Automation) │  │   (Billing)  │  │   (Target)   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

**Frontend:**
- **Framework:** Next.js 15 (App Router, RSC)
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 4.x
- **UI Components:** shadcn/ui
- **State Management:** React Context + Zustand (for complex client state)
- **Forms:** React Hook Form + Zod validation

**Backend:**
- **Database:** PostgreSQL (via Supabase)
- **Authentication:** Supabase Auth (with Magic Links & OAuth)
- **API Layer:** Next.js API Routes + Supabase Edge Functions
- **Storage:** Supabase Storage (for encrypted env files)
- **Real-time:** Supabase Realtime (for breach alerts)

**Infrastructure:**
- **Hosting:** Vercel (Frontend + Edge Functions)
- **Database/Auth:** Supabase
- **CDN:** Vercel Edge Network
- **Encryption:** Web Crypto API + libsodium (for server-side)

**External Services:**
- **Browserbase:** Automated browser sessions for key rotation
- **Stripe:** Subscription billing and payment processing

**Observability:**
- **Logging:** Vercel Logs + Supabase Logs
- **Monitoring:** Vercel Analytics
- **Error Tracking:** Sentry (recommended)

---

## Data Model

### Core Entities

#### 1. **users** (Supabase Auth + Extended Profile)
```sql
CREATE TABLE public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  company_name TEXT,
  role TEXT DEFAULT 'owner', -- 'owner', 'admin', 'member'
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free', -- 'free', 'pro', 'enterprise'
  subscription_status TEXT DEFAULT 'active', -- 'active', 'cancelled', 'expired'
  stripe_customer_id TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_stripe ON public.user_profiles(stripe_customer_id);
```

#### 2. **workspaces**
```sql
CREATE TABLE public.workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  owner_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_workspaces_owner ON public.workspaces(owner_id);
CREATE INDEX idx_workspaces_slug ON public.workspaces(slug);
```

#### 3. **workspace_members**
```sql
CREATE TABLE public.workspace_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member', -- 'owner', 'admin', 'member', 'contractor'
  invited_by UUID REFERENCES public.user_profiles(id),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, user_id)
);

CREATE INDEX idx_workspace_members_workspace ON public.workspace_members(workspace_id);
CREATE INDEX idx_workspace_members_user ON public.workspace_members(user_id);
```

#### 4. **projects**
```sql
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  environment TEXT NOT NULL DEFAULT 'development', -- 'development', 'staging', 'production'
  created_by UUID NOT NULL REFERENCES public.user_profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, slug, environment)
);

CREATE INDEX idx_projects_workspace ON public.projects(workspace_id);
CREATE INDEX idx_projects_created_by ON public.projects(created_by);
```

#### 5. **env_files** (Encrypted Environment Variables)
```sql
CREATE TABLE public.env_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  version INTEGER NOT NULL DEFAULT 1,
  
  -- Encryption metadata
  encrypted_content TEXT NOT NULL, -- Encrypted env variables
  encryption_key_id TEXT NOT NULL, -- Reference to encryption key
  salt TEXT NOT NULL, -- For additional security
  
  -- File metadata
  file_size INTEGER NOT NULL,
  variable_count INTEGER NOT NULL,
  
  -- Audit
  uploaded_by UUID NOT NULL REFERENCES public.user_profiles(id),
  uploaded_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true,
  
  UNIQUE(project_id, version)
);

CREATE INDEX idx_env_files_project ON public.env_files(project_id);
CREATE INDEX idx_env_files_active ON public.env_files(project_id, is_active) WHERE is_active = true;
```

#### 6. **secret_links** (Encrypted Access Links)
```sql
CREATE TABLE public.secret_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  env_file_id UUID NOT NULL REFERENCES public.env_files(id) ON DELETE CASCADE,
  
  -- Link metadata
  link_token TEXT NOT NULL UNIQUE, -- URL-safe unique token
  recipient_email TEXT NOT NULL,
  recipient_email_hash TEXT NOT NULL, -- SHA-256 hash for lookup
  
  -- Device binding
  device_fingerprint TEXT, -- Set on first access
  bound_at TIMESTAMPTZ, -- When device was bound
  
  -- Access control
  max_access_count INTEGER, -- NULL = unlimited
  access_count INTEGER DEFAULT 0,
  expires_at TIMESTAMPTZ,
  is_revoked BOOLEAN DEFAULT false,
  
  -- Audit
  created_by UUID NOT NULL REFERENCES public.user_profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_accessed_at TIMESTAMPTZ,
  revoked_at TIMESTAMPTZ,
  revoked_by UUID REFERENCES public.user_profiles(id)
);

CREATE INDEX idx_secret_links_token ON public.secret_links(link_token);
CREATE INDEX idx_secret_links_email_hash ON public.secret_links(recipient_email_hash);
CREATE INDEX idx_secret_links_env_file ON public.secret_links(env_file_id);
CREATE INDEX idx_secret_links_active ON public.secret_links(env_file_id, is_revoked, expires_at) 
  WHERE is_revoked = false;
```

#### 7. **api_key_rotations** (Automated Key Rotation)
```sql
CREATE TABLE public.api_key_rotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  
  -- Service configuration
  service_name TEXT NOT NULL, -- 'stripe', 'openai', 'aws', etc.
  service_key_name TEXT NOT NULL, -- The env variable name (e.g., 'STRIPE_API_KEY')
  
  -- Rotation settings
  rotation_frequency_days INTEGER NOT NULL DEFAULT 30,
  last_rotated_at TIMESTAMPTZ,
  next_rotation_at TIMESTAMPTZ NOT NULL,
  
  -- Browserbase integration
  browserbase_automation_id TEXT,
  
  -- Status
  is_enabled BOOLEAN DEFAULT true,
  rotation_status TEXT DEFAULT 'pending', -- 'pending', 'in_progress', 'success', 'failed'
  last_error TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_api_key_rotations_project ON public.api_key_rotations(project_id);
CREATE INDEX idx_api_key_rotations_next ON public.api_key_rotations(next_rotation_at) 
  WHERE is_enabled = true;
```

#### 8. **rotation_history**
```sql
CREATE TABLE public.rotation_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rotation_config_id UUID NOT NULL REFERENCES public.api_key_rotations(id) ON DELETE CASCADE,
  
  -- Rotation details
  old_key_preview TEXT, -- Last 4 chars only
  new_key_preview TEXT, -- Last 4 chars only
  rotated_at TIMESTAMPTZ DEFAULT NOW(),
  rotation_method TEXT DEFAULT 'automated', -- 'automated', 'manual'
  
  -- Result
  status TEXT NOT NULL, -- 'success', 'failed', 'partial'
  error_message TEXT,
  duration_ms INTEGER,
  
  performed_by UUID REFERENCES public.user_profiles(id)
);

CREATE INDEX idx_rotation_history_config ON public.rotation_history(rotation_config_id);
CREATE INDEX idx_rotation_history_date ON public.rotation_history(rotated_at DESC);
```

#### 9. **access_logs** (Security Audit Trail)
```sql
CREATE TABLE public.access_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  secret_link_id UUID NOT NULL REFERENCES public.secret_links(id) ON DELETE CASCADE,
  
  -- Access details
  accessed_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address INET,
  user_agent TEXT,
  device_fingerprint TEXT,
  
  -- Access result
  access_granted BOOLEAN NOT NULL,
  denial_reason TEXT, -- If access_granted = false
  
  -- Geolocation (optional)
  country_code TEXT,
  city TEXT
);

CREATE INDEX idx_access_logs_link ON public.access_logs(secret_link_id);
CREATE INDEX idx_access_logs_date ON public.access_logs(accessed_at DESC);
CREATE INDEX idx_access_logs_denied ON public.access_logs(secret_link_id, access_granted) 
  WHERE access_granted = false;
```

#### 10. **breach_alerts**
```sql
CREATE TABLE public.breach_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  
  -- Alert details
  alert_type TEXT NOT NULL, -- 'unauthorized_access', 'old_key_usage', 'suspicious_pattern'
  severity TEXT NOT NULL, -- 'low', 'medium', 'high', 'critical'
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  
  -- Related entities
  secret_link_id UUID REFERENCES public.secret_links(id),
  access_log_id UUID REFERENCES public.access_logs(id),
  
  -- Alert status
  status TEXT DEFAULT 'open', -- 'open', 'investigating', 'resolved', 'false_positive'
  resolved_at TIMESTAMPTZ,
  resolved_by UUID REFERENCES public.user_profiles(id),
  resolution_notes TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_breach_alerts_project ON public.breach_alerts(project_id);
CREATE INDEX idx_breach_alerts_status ON public.breach_alerts(status, created_at DESC);
CREATE INDEX idx_breach_alerts_severity ON public.breach_alerts(severity, status);
```

#### 11. **subscriptions**
```sql
CREATE TABLE public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  
  -- Stripe integration
  stripe_subscription_id TEXT UNIQUE NOT NULL,
  stripe_price_id TEXT NOT NULL,
  
  -- Subscription details
  tier TEXT NOT NULL, -- 'free', 'starter', 'pro', 'enterprise'
  status TEXT NOT NULL, -- 'active', 'past_due', 'cancelled', 'incomplete'
  
  -- Billing period
  current_period_start TIMESTAMPTZ NOT NULL,
  current_period_end TIMESTAMPTZ NOT NULL,
  cancel_at_period_end BOOLEAN DEFAULT false,
  
  -- Usage limits
  max_projects INTEGER,
  max_team_members INTEGER,
  max_rotations_per_month INTEGER,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_user ON public.subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe ON public.subscriptions(stripe_subscription_id);
```

### Key Relationships

- **User → Workspaces:** One-to-Many (a user can own multiple workspaces)
- **Workspace → Members:** Many-to-Many (through workspace_members)
- **Workspace → Projects:** One-to-Many
- **Project → EnvFiles:** One-to-Many (versioned)
- **EnvFile → SecretLinks:** One-to-Many
- **SecretLink → AccessLogs:** One-to-Many
- **Project → APIKeyRotations:** One-to-Many
- **APIKeyRotation → RotationHistory:** One-to-Many
- **User → Subscription:** One-to-One

---

## API Endpoints

### Authentication

```
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/magic-link
GET    /api/auth/callback
GET    /api/auth/me
```

### Workspaces

```
GET    /api/workspaces
POST   /api/workspaces
GET    /api/workspaces/:workspaceId
PATCH  /api/workspaces/:workspaceId
DELETE /api/workspaces/:workspaceId

GET    /api/workspaces/:workspaceId/members
POST   /api/workspaces/:workspaceId/members/invite
DELETE /api/workspaces/:workspaceId/members/:memberId
PATCH  /api/workspaces/:workspaceId/members/:memberId/role
```

### Projects

```
GET    /api/workspaces/:workspaceId/projects
POST   /api/workspaces/:workspaceId/projects
GET    /api/projects/:projectId
PATCH  /api/projects/:projectId
DELETE /api/projects/:projectId
```

### Environment Files

```
GET    /api/projects/:projectId/env-files
POST   /api/projects/:projectId/env-files/upload
GET    /api/projects/:projectId/env-files/:envFileId
DELETE /api/projects/:projectId/env-files/:envFileId
GET    /api/projects/:projectId/env-files/:envFileId/versions
POST   /api/projects/:projectId/env-files/:envFileId/rollback
```

### Secret Links

```
POST   /api/env-files/:envFileId/links
GET    /api/env-files/:envFileId/links
DELETE /api/links/:linkId
PATCH  /api/links/:linkId/revoke

# Public endpoint for accessing secrets
GET    /api/public/secrets/:linkToken
POST   /api/public/secrets/:linkToken/verify
```

### Key Rotation

```
GET    /api/projects/:projectId/rotations
POST   /api/projects/:projectId/rotations
GET    /api/rotations/:rotationId
PATCH  /api/rotations/:rotationId
DELETE /api/rotations/:rotationId
POST   /api/rotations/:rotationId/trigger
GET    /api/rotations/:rotationId/history
```

### Security & Monitoring

```
GET    /api/projects/:projectId/access-logs
GET    /api/projects/:projectId/breach-alerts
PATCH  /api/breach-alerts/:alertId/resolve
GET    /api/projects/:projectId/security-dashboard
```

### Billing

```
GET    /api/billing/plans
POST   /api/billing/checkout
POST   /api/billing/portal
GET    /api/billing/subscription
POST   /api/billing/subscription/cancel
POST   /api/billing/subscription/resume
POST   /api/webhooks/stripe
```

---

## Feature Breakdown

### Feature 1: Encrypted Secret Links

**User Story:** As a startup founder, I want to share environment variables with contractors via encrypted links so that they can access secrets without me exposing the raw API keys.

**Technical Implementation:**

1. **Encryption Flow:**
   ```
   Client uploads .env → 
   Server encrypts with AES-256-GCM → 
   Stores encrypted blob + salt + key_id → 
   Generates unique link token
   ```

2. **Key Components:**
   - **Upload Handler:** Parse .env file, validate format
   - **Encryption Service:** Use Web Crypto API (AES-256-GCM)
   - **Link Generator:** Create cryptographically secure token
   - **Email Hashing:** SHA-256 hash of recipient email for lookup

3. **Access Flow:**
   ```
   Recipient clicks link →
   Server validates: token + email hash + device fingerprint →
   If valid: Decrypt and return env vars (server-side only) →
   Client receives temporary JWT with env data →
   JWT expires after 5 minutes
   ```

4. **Security Measures:**
   - Device fingerprinting (canvas + WebGL + user agent)
   - Email verification required on first access
   - Rate limiting: 5 attempts per hour per IP
   - Link expiration and access count limits

**Acceptance Criteria:**
- [ ] User can upload .env file (max 50KB)
- [ ] System encrypts file and generates shareable link
- [ ] Recipient must verify email before accessing
- [ ] Link binds to first device used
- [ ] Access logs are created for every attempt
- [ ] Owner can revoke link anytime

**Engineering Challenges:**
- Device fingerprinting reliability across browsers
- Handling encryption key rotation
- Performance of decryption for large env files
- Secure temporary JWT generation

---

### Feature 2: Automated Key Rotation via Browserbase

**User Story:** As a startup founder, I want API keys to rotate automatically so that I don't have to manually update them every month.

**Technical Implementation:**

1. **Rotation Configuration:**
   - User connects service accounts (OAuth when possible)
   - Defines rotation frequency (7, 14, 30, 90 days)
   - Maps env variable names to services

2. **Browserbase Integration:**
   ```typescript
   // Pseudo-code for rotation job
   async function rotateKey(rotationConfig: APIKeyRotation) {
     // 1. Launch Browserbase session
     const session = await browserbase.launch({
       apiKey: process.env.BROWSERBASE_API_KEY,
       viewport: { width: 1920, height: 1080 }
     });
     
     // 2. Navigate to service dashboard
     await session.goto(rotationConfig.serviceDashboardUrl);
     
     // 3. Authenticate (stored credentials)
     await session.authenticate(rotationConfig.credentials);
     
     // 4. Generate new API key
     const newKey = await session.generateNewKey();
     
     // 5. Revoke old key (if safe)
     await session.revokeOldKey(rotationConfig.oldKeyId);
     
     // 6. Update encrypted env file
     await updateEnvFile(rotationConfig.envFileId, {
       [rotationConfig.keyName]: newKey
     });
     
     // 7. Log history
     await logRotation(rotationConfig.id, { success: true, newKey });
   }
   ```

3. **Cron Job (Supabase Edge Function):**
   ```sql
   -- pg_cron extension
   SELECT cron.schedule(
     'rotate-api-keys',
     '0 2 * * *', -- 2 AM daily
     $$
     SELECT net.http_post(
       'https://your-project.supabase.co/functions/v1/rotate-keys',
       '{}',
       headers := '{"Authorization": "Bearer SECRET"}'::jsonb
     );
     $$
   );
   ```

**Acceptance Criteria:**
- [ ] User can configure rotation for supported services
- [ ] System checks rotation schedule daily
- [ ] Browserbase successfully automates key generation
- [ ] Old keys are revoked after new keys are confirmed working
- [ ] Rotation history is maintained
- [ ] Failure notifications sent via email

**Engineering Challenges:**
- Different UI flows for each service (Stripe, OpenAI, AWS, etc.)
- Handling 2FA during automated login
- Detecting if new key is working before revoking old one
- Browserbase session reliability and error handling
- Cost optimization (minimize Browserbase usage)

---

### Feature 3: Breach Detection & Alerts

**User Story:** As a startup founder, I want to be alerted when old contractors try to access API keys so I can prevent security breaches.

**Technical Implementation:**

1. **Detection Triggers:**
   - Expired link access attempt
   - Revoked link access attempt
   - Access from new device after binding
   - Old API key usage detected (requires API monitoring)
   - Suspicious access patterns (multiple countries, rapid requests)

2. **Alert Service:**
   ```typescript
   interface BreachDetector {
     async checkAccessAttempt(
       linkId: string, 
       accessDetails: AccessDetails
     ): Promise<BreachAlert | null> {
       // Check 1: Is link expired/revoked?
       // Check 2: Device fingerprint match?
       // Check 3: Geolocation suspicious?
       // Check 4: Rate limit exceeded?
       
       if (suspicious) {
         return await createBreachAlert({
           type: 'unauthorized_access',
           severity: calculateSeverity(),
           projectId: link.projectId
         });
       }
       
       return null;
     }
   }
   ```

3. **Real-time Notifications:**
   - Supabase Realtime for instant alerts
   - Email notifications for critical alerts
   - Webhook support for integration with Slack/Discord

**Acceptance Criteria:**
- [ ] System detects unauthorized access attempts
- [ ] Alerts are created with appropriate severity
- [ ] Owner receives real-time notifications
- [ ] Dashboard shows security timeline
- [ ] Owner can mark alerts as resolved/false positive

**Engineering Challenges:**
- Defining "suspicious" behavior accurately
- Minimizing false positives
- Real-time notification delivery
- API monitoring implementation for old key detection

---

### Feature 4: Workspace & Team Management

**User Story:** As a startup founder, I want to organize projects by workspace and invite team members so multiple people can manage secrets.

**Technical Implementation:**

1. **Invitation Flow:**
   ```
   Owner invites member by email →
   System generates magic link →
   Email sent with invitation →
   Recipient clicks, creates account →
   Automatically added to workspace
   ```

2. **Role-Based Access Control (RBAC):**
   ```typescript
   enum Role {
     OWNER = 'owner',       // Full access
     ADMIN = 'admin',       // Everything except billing
     MEMBER = 'member',     // Read/write projects
     CONTRACTOR = 'contractor' // Read-only via links
   }
   
   const permissions = {
     owner: ['*'],
     admin: ['workspace:*', 'project:*', 'rotation:*'],
     member: ['project:read', 'project:write', 'links:create'],
     contractor: ['links:access']
   };
   ```

**Acceptance Criteria:**
- [ ] Owner can create workspace
- [ ] Owner can invite members with roles
- [ ] Members can only perform permitted actions
- [ ] Transfer ownership capability
- [ ] Remove members from workspace

---

## Security Architecture

### Encryption Strategy

1. **At-Rest Encryption:**
   - Environment variables: AES-256-GCM
   - Encryption keys: Managed via Supabase Vault
   - Database: PostgreSQL native encryption (Supabase managed)

2. **In-Transit Encryption:**
   - All communications over HTTPS/TLS 1.3
   - WebSocket connections via WSS

3. **Client-Side Security:**
   - Device fingerprinting for link binding
   - No persistent storage of secrets in browser
   - Content Security Policy (CSP) headers

### Authentication & Authorization

- **Authentication:** Supabase Auth (JWT-based)
- **Session Management:** HTTP-only cookies
- **API Protection:** Bearer token + CSRF protection
- **Row-Level Security (RLS):** PostgreSQL policies

### Compliance Considerations

- **GDPR:** User data export/deletion capabilities
- **SOC 2 Type II:** Audit logging for all operations
- **Data Residency:** Configurable Supabase region

---

## Implementation Plan

### Phase 1: MVP Foundation (Weeks 1-3)

**Week 1: Project Setup & Authentication**
- [ ] Initialize Next.js project with TypeScript
- [ ] Set up Supabase project (database, auth)
- [ ] Configure Vercel deployment
- [ ] Implement authentication (email/password, magic links)
- [ ] Create database schema (users, workspaces, projects)
- [ ] Set up RLS policies

**Week 2: Core Secret Management**
- [ ] Build env file upload UI
- [ ] Implement encryption service
- [ ] Create secret links generation
- [ ] Build link access validation
- [ ] Implement device fingerprinting
- [ ] Create access logs

**Week 3: Dashboard & Basic UI**
- [ ] Build workspace dashboard
- [ ] Create project management UI
- [ ] Implement secret links listing
- [ ] Build access logs viewer
- [ ] Add basic analytics

### Phase 2: Key Rotation (Weeks 4-5)

**Week 4: Rotation Infrastructure**
- [ ] Set up Browserbase account
- [ ] Create rotation configuration UI
- [ ] Build rotation scheduler (cron)
- [ ] Implement rotation history tracking

**Week 5: Service Integrations**
- [ ] Stripe key rotation automation
- [ ] OpenAI key rotation automation
- [ ] Generic API rotation template
- [ ] Test rotation flows end-to-end

### Phase 3: Security Features (Week 6)

- [ ] Implement breach detection logic
- [ ] Build alert notification system
- [ ] Create security dashboard
- [ ] Add email/webhook notifications
- [ ] Implement alert resolution workflow

### Phase 4: Team Features (Week 7)

- [ ] Workspace member invitations
- [ ] Role-based access control
- [ ] Team member management UI
- [ ] Activity feed for team

### Phase 5: Monetization (Week 8)

- [ ] Integrate Stripe billing
- [ ] Define usage limits per tier
- [ ] Implement subscription management
- [ ] Build pricing page
- [ ] Add usage tracking/metering

### Phase 6: Polish & Launch (Weeks 9-10)

- [ ] End-to-end testing
- [ ] Performance optimization
- [ ] Security audit
- [ ] Documentation
- [ ] Marketing site
- [ ] Beta launch

---

## Monetization Gating Logic

### Free Tier (Trial - 14 days)
- **Limits:** 1 workspace, 2 projects, 3 team members, 5 rotations/month
- **Trigger to Upgrade:** "Upgrade to Pro" banner after 7 days
- **Hard Gates:**
  - Creating 3rd project shows paywall modal
  - Inviting 4th team member shows paywall modal
  - After 14 days, workspace becomes read-only

### Starter Tier ($29/month)
- **Limits:** 1 workspace, 10 projects, 5 team members, 50 rotations/month
- **Features:** Basic rotation, breach detection, email support

### Pro Tier ($99/month)
- **Limits:** 3 workspaces, 50 projects, 15 team members, 500 rotations/month
- **Features:** All Starter + Priority support, advanced analytics, Slack integration

### Enterprise Tier (Custom)
- **Limits:** Unlimited
- **Features:** All Pro + SSO, dedicated support, custom integrations, SLA

**Gating Implementation:**
```typescript
async function checkProjectLimit(userId: string): Promise<boolean> {
  const subscription = await getSubscription(userId);
  const projectCount = await getUserProjectCount(userId);
  
  const limits = {
    free: 2,
    starter: 10,
    pro: 50,
    enterprise: Infinity
  };
  
  return projectCount < limits[subscription.tier];
}
```

---

## Next Steps

1. **Environment Setup:** Create Supabase project, configure Vercel
2. **Database Migration:** Run initial schema creation
3. **Authentication:** Implement Supabase Auth integration
4. **Core Feature:** Start with env file upload and encryption
5. **Iterative Development:** Build feature-by-feature following the plan

---

## Questions for Product Team

1. Should we support 2FA for accessing secret links?
2. What services should we prioritize for automated rotation?
3. Do we need audit logs export (for compliance)?
4. Should contractors be able to create accounts or remain anonymous?
5. What's the maximum env file size we should support?

---

**Document End**

