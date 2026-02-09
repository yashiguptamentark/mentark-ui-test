# Graduate Analytics – Complete UX Workflow & API Reference

> Internal design document covering the end-to-end user journey, UI elements, and API endpoints for the Graduate Analytics section.

---

## Table of Contents

1. [Flow Overview](#flow-overview)
2. [Phase 1: Context Wizard](#phase-1-context-wizard)
3. [Phase 2: Questions Engine](#phase-2-questions-engine)
4. [Phase 3: Execution & Scoring](#phase-3-execution--scoring)
5. [Phase 4: Results Dashboards](#phase-4-results-dashboards)
6. [Phase 5: Simulation Paths](#phase-5-simulation-paths)
7. [Degree-wise Reference Tables](#degree-wise-reference-tables)
8. [API Endpoint Summary](#api-endpoint-summary)

---

## Flow Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Context Wizard │ ──► │    Questions    │ ──► │    Execution    │ ──► │     Results     │ ──► │   Simulation    │
│  /graduate-     │     │  /graduate-     │     │  POST /api/     │     │  /graduate-     │     │  /graduate-     │
│  analytics      │     │  analytics/     │     │  career-        │     │  analytics/     │     │  analytics/     │
│                 │     │  questions      │     │  stimulation/   │     │  results/{deg}  │     │  {deg}/path-*   │
│                 │     │                 │     │  execute        │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘
```

**User Journey Summary:**
1. User selects degree type → stream → year (4 steps total).
2. User answers 45 questions (degree/year-specific).
3. System computes signals & indices (stored in Supabase).
4. Dashboard renders analytics with AI narratives.
5. (Optional) User explores career simulation paths.

---

## Phase 1: Context Wizard

**Route:** `/graduate-analytics`  
**Component:** `GraduateAnalyticsPage`

### Screens & Flow

| Step | Screen Component | User Action | State Update | Next Screen |
|------|------------------|-------------|--------------|-------------|
| 1 | `UGLevelScreen` | Click "I'm an Undergraduate" | `level = 'undergraduate'` | Degree |
| 2 | `DegreeTypeScreen` | Select degree card | `degree_type = selected` | Stream |
| 3 | `StreamScreen` | Select stream card | `stream = selected` | Year or BA-General-Year |
| 4 | `YearScreen` / `BAGeneralYearScreen` | Select year | `year = 1\|2\|3\|4` | Context Locked |
| 5 | Context Locked | Click "Start Questions" | Opens Profile Modal | Questions |

### UI Buttons

| Button | Location | Action |
|--------|----------|--------|
| **Back to Home** | Header | `router.push('/')` |
| **Back** | Each screen (from Step 2) | `handleBack()` – go to previous screen |
| **[Degree Card]** | Step 2 | `handleDegreeSelect(degreeType)` |
| **[Stream Card]** | Step 3 | `handleStreamSelect(stream)` |
| **[Year Button]** | Step 4 | `handleYearSelect(year)` |
| **Start Questions** | Step 5 | Opens `UserProfileModal` → on submit → `navigateToQuestions()` |

### Degree Options

| ID | Label | Icon | Streams |
|----|-------|------|---------|
| `engineering` | Engineering / Technology | ⚙️ | cs_it, mechanical, electrical, electronics |
| `commerce` | Commerce / Management | 📈 | bcom, bba, ba_economics |
| `science` | Science (Pure / Applied) | ⚛️ | computer_science, biotechnology, mathematics, physics, chemistry, biology |
| `arts` | Arts & Humanities | 📚 | psychology, political_science, sociology, mass_communication, ba_general |
| `bpharm` | Pharmacy | 💊 | bpharm |

### Stream Options

| Stream ID | Label | Applicable Degrees |
|-----------|-------|-------------------|
| `cs_it` | Computer Science / IT | engineering |
| `mechanical` | Mechanical Engineering | engineering |
| `electrical` | Electrical Engineering | engineering |
| `electronics` | Electronics Engineering | engineering |
| `bcom` | B.Com (General Commerce) | commerce |
| `bba` | BBA (Management-Oriented) | commerce |
| `ba_economics` | BA Economics (Finance-Oriented) | commerce |
| `computer_science` | B.Sc. Computer Science | science |
| `biotechnology` | B.Sc. Biotechnology / Life Sciences | science |
| `mathematics` | Mathematics | science |
| `physics` | B.Sc. Physics | science |
| `chemistry` | B.Sc. Chemistry | science |
| `biology` | B.Sc. Biology | science |
| `psychology` | BA Psychology | arts |
| `political_science` | BA Political Science | arts |
| `sociology` | BA Sociology | arts |
| `mass_communication` | BA Mass Communication / Media Studies | arts |
| `ba_general` | BA General | arts |
| `bpharm` | B.Pharm | bpharm |

### Storage on Context Complete

```javascript
sessionStorage.setItem('graduate-context', JSON.stringify({
  level: 'undergraduate',
  degree_type: 'commerce',
  stream: 'bba',
  year: 2
}));
```

---

## Phase 2: Questions Engine

**Route:** `/graduate-analytics/questions`  
**Component:** `GraduateQuestionsPage`

### Load Sequence

1. Read `graduate-context` from `sessionStorage`.
2. Validate stream is supported (`isStreamSupported()`).
3. Map stream to branch code (`mapStreamToBranchCode()`).
4. Fetch questions from API.

### API: Fetch Questions

```
GET /api/career-stimulation/questions?branch={BRANCH_CODE}&year={YEAR}[&stream={STREAM_ID}]
```

| Parameter | Required | Description |
|-----------|----------|-------------|
| `branch` | Yes | Branch code: `ENGINEERING`, `COMMERCE`, `BBA`, `BA`, `BSC_CS`, `BSC_BIO`, etc. |
| `year` | Yes | Academic year: 1, 2, 3, or 4 |
| `stream` | Conditional | Required for BA streams and some BSc (e.g., `psychology`, `computer_science`, `biotechnology`) |

**Response:**
```json
{
  "success": true,
  "questions": [
    {
      "question_id": "uuid",
      "text": "Question text...",
      "category": "academic",
      "domain": "academic",
      "branch": "BBA",
      "year": 1,
      "options": [
        { "option_id": "uuid", "label": "A", "text": "Option text", "display_order": 1 }
      ]
    }
  ]
}
```

### UI Elements

| Element | Description |
|---------|-------------|
| **Progress Bar** | Shows current question / total questions |
| **Question Card** | Displays question text |
| **Option Buttons** | Single-select: radio-style; Multi-select: checkbox-style |
| **Previous Button** | `handlePrevious()` – go to previous question |
| **Next Button** | `handleNext()` – go to next question |
| **Submit Button** | Appears on last question; calls `handleSubmit()` |

### State Management

```typescript
const [responses, setResponses] = useState<Record<string, string>>({});
// Single-select: { "question_id": "option_id" }
// Multi-select: { "question_id": "[\"opt1\",\"opt2\"]" }
```

---

## Phase 3: Execution & Scoring

### API: Execute Career Simulation

```
POST /api/career-stimulation/execute
```

**Request Body:**
```json
{
  "user_id": "uuid-v4",
  "branch": "BBA",
  "stream": "bba",
  "year": 2,
  "responses": {
    "question_id_1": "option_id_a",
    "question_id_2": "[\"option_id_b\",\"option_id_c\"]"
  },
  "user_context": {
    "consent_given": true
  }
}
```

**Response:**
```json
{
  "success": true,
  "execution_id": "uuid",
  "composed_output": { ... }
}
```

### What Happens Server-Side

1. **Store responses** → `user_responses` table.
2. **Compute signals** via `option_signal_map` → `user_signal_scores` table.
3. **Compute indices** → `user_academic_indices`, `user_signal_indices` tables.
4. Return execution ID and composed output.

### Post-Execution Storage & Routing

```javascript
// Storage
setUserId(userId);  // Cookie + sessionStorage hybrid
sessionStorage.setItem('career-simulation-user-id', userId);
sessionStorage.setItem('career-simulation-composed-output', JSON.stringify(result.composed_output));
sessionStorage.setItem('career-simulation-execution-id', result.execution_id);
sessionStorage.setItem('career-simulation-academic-year', year.toString());

// Route to results based on stream + year
router.push('/graduate-analytics/results/{degree-stream-year}');
```

---

## Phase 4: Results Dashboards

Each results page:
1. Reads `career-simulation-user-id` from sessionStorage.
2. Calls analytics API(s).
3. Renders dashboard with AI descriptions.
4. Provides CTAs to simulation paths.

### Common UI Buttons

| Button | Action |
|--------|--------|
| **Back to Questions** | `router.push('/graduate-analytics/questions')` |
| **Back to Home** | `router.push('/')` |
| **Explore Simulation Paths** | Navigate to path selection |
| **Export PDF** | Call `/api/export-report` |

---

## Phase 5: Simulation Paths

### Flow Pattern

```
Results Dashboard
       │
       ▼
Path Selection (/graduate-analytics/{degree}-y{N}/path-selection)
       │
       │  GET /api/career-stimulation/{degree}-y{N}/options?user_id=...
       │
       ▼
Path Stimulation (/graduate-analytics/{degree}-y{N}/path-stimulation?path_id=...)
       │
       │  GET /api/career-stimulation/{degree}-y{N}?user_id=...&path_id=...
       │
       ▼
AI-Generated Slides (slideshow UI)
```

### Generic Simulation Selector

**Route:** `/graduate-analytics/simulation/select`

- Reads context to determine branch.
- Fetches analytics.
- Uses eligibility functions to show available paths.

---

## Degree-wise Reference Tables

### Engineering (4-Year)

| Stream | Year | Results Route | Analytics API | Simulation Route |
|--------|------|---------------|---------------|------------------|
| CSE (`cs_it`) | 1 | `/graduate-analytics/results/engineering-cse-y1` | `GET /api/analytics/engineering?user_id=...&academic_year=1&branch=CSE` | `/graduate-analytics/engineering-y3/path-selection` (Y3 only) |
| CSE | 2 | `/graduate-analytics/results/engineering-cse-y2` | `GET /api/analytics/engineering?...&academic_year=2&branch=CSE` | — |
| CSE | 3 | `/graduate-analytics/results/engineering-cse-y3` | `GET /api/analytics/engineering?...&academic_year=3&branch=CSE` | `/graduate-analytics/engineering-y3/path-selection` |
| CSE | 4 | `/graduate-analytics/results/engineering-cse-y4` | `GET /api/analytics/engineering?...&academic_year=4&branch=CSE` | — |
| Mechanical (`mechanical`) | 1-4 | `.../engineering-me-y{N}` | `...&branch=ME` | — |
| Electrical (`electrical`) | 1-4 | `.../engineering-ee-y{N}` | `...&branch=EE` | — |
| Electronics (`electronics`) | 1-4 | `.../engineering-ece-y{N}` | `...&branch=ECE` | — |

### Commerce (3-Year)

| Stream | Year | Results Route | Analytics API | Simulation Routes |
|--------|------|---------------|---------------|-------------------|
| B.Com (`bcom`) | 1 | `/graduate-analytics/results/commerce` | `GET /api/analytics/commerce?user_id=...&academic_year=1` | `/graduate-analytics/commerce-y1/path-selection` |
| B.Com | 2 | `/graduate-analytics/results/commerce` | `...&academic_year=2` | `/graduate-analytics/commerce-y2/path-selection` |
| B.Com | 3 | `/graduate-analytics/results/commerce` | `...&academic_year=3` | `/graduate-analytics/commerce-y3/path-selection` |

### BBA (3-Year)

| Year | Results Route | Analytics API | Path Selection | Path Stimulation | Options API |
|------|---------------|---------------|----------------|------------------|-------------|
| 1 | `/graduate-analytics/results/bba` | `GET /api/analytics/bba?user_id=...&academic_year=1` | `/graduate-analytics/bba-y1/path-selection` | `/graduate-analytics/bba-y1/path-stimulation` | `GET /api/career-stimulation/bba-y1/options?user_id=...` |
| 2 | `/graduate-analytics/results/bba` | `...&academic_year=2` | `/graduate-analytics/bba-y2/path-selection` | `/graduate-analytics/bba-y2/path-stimulation` | `GET /api/career-stimulation/bba-y2/options?user_id=...` |
| 3 | `/graduate-analytics/results/bba` | `...&academic_year=3` | `/graduate-analytics/bba-y3/path-selection` | `/graduate-analytics/bba-y3/path-stimulation` | `GET /api/career-stimulation/bba-y3/options?user_id=...` |

**BBA Path Generation API:**
```
GET /api/career-stimulation/bba-y{N}?user_id=...&age=...&path_id=...
```

### B.Sc. Computer Science (3-Year)

| Year | Results Route | Analytics API |
|------|---------------|---------------|
| 1 | `/graduate-analytics/results/bsc-cs-y1` | `GET /api/analytics/bsc-cs?user_id=...&academic_year=1` |
| 2 | `/graduate-analytics/results/bsc-cs-y2` | `...&academic_year=2` |
| 3 | `/graduate-analytics/results/bsc-cs-y3` | `...&academic_year=3` |

### B.Sc. Biotechnology / Life Sciences (3-Year)

| Year | Results Route | Analytics API |
|------|---------------|---------------|
| 1 | `/graduate-analytics/results/bsc-bio-y1` | `GET /api/analytics/bsc-bio?user_id=...&academic_year=1` |
| 2 | `/graduate-analytics/results/bsc-bio-y2` | `...&academic_year=2` |
| 3 | `/graduate-analytics/results/bsc-bio-y3` | `...&academic_year=3` |

### B.Sc. Mathematics (3-Year)

| Year | Results Route | Analytics API |
|------|---------------|---------------|
| 1 | `/graduate-analytics/results/bsc-math-y1` | `GET /api/analytics/bsc-math?user_id=...&academic_year=1` |
| 2 | `/graduate-analytics/results/bsc-math-y2` | `...&academic_year=2` |
| 3 | `/graduate-analytics/results/bsc-math-y3` | `...&academic_year=3` |

### B.Sc. Physics (3-Year)

| Year | Results Route | Analytics API |
|------|---------------|---------------|
| 1 | `/graduate-analytics/results/bsc-physics` | `GET /api/analytics/bsc-physics?user_id=...&academic_year=1` |
| 2 | `/graduate-analytics/results/bsc-physics-y2` | `...&academic_year=2` |
| 3 | `/graduate-analytics/results/bsc-physics-y3` | `...&academic_year=3` |

### B.Sc. Chemistry (3-Year)

| Year | Results Route | Analytics API |
|------|---------------|---------------|
| 1 | `/graduate-analytics/results/bsc-chemistry-y1` | `GET /api/analytics/bsc-chemistry?user_id=...&academic_year=1` |
| 2 | `/graduate-analytics/results/bsc-chemistry-y2` | `...&academic_year=2` |
| 3 | `/graduate-analytics/results/bsc-chemistry-y3` | `...&academic_year=3` |

### B.Sc. Biology (3-Year)

| Year | Results Route | Analytics API |
|------|---------------|---------------|
| 1 | `/graduate-analytics/results/bsc-biology-y1` | `GET /api/analytics/bsc-biology?user_id=...&academic_year=1` |
| 2 | `/graduate-analytics/results/bsc-biology-y2` | `...&academic_year=2` |
| 3 | `/graduate-analytics/results/bsc-biology-y3` | `...&academic_year=3` |

### BA Psychology (3-Year)

| Year | Results Route | Analytics API | Simulation Route |
|------|---------------|---------------|------------------|
| 1 | `/graduate-analytics/results/ba-psychology-y1` | `GET /api/analytics/ba-psychology-y1?user_id=...` | `/graduate-analytics/ba-psychology-y1/simulation` |
| 2 | `/graduate-analytics/results/ba-psychology-y2` | `GET /api/analytics/ba-psychology-y2?user_id=...` | `/graduate-analytics/ba-psychology-y2/simulation` |
| 3 | `/graduate-analytics/results/ba-psychology-y3` | `GET /api/analytics/ba-psychology-y3?user_id=...` | `/graduate-analytics/ba-psychology-y3/simulation` |

### BA Political Science (3-Year)

| Year | Results Route | Analytics API | Simulation Route |
|------|---------------|---------------|------------------|
| 1 | `/graduate-analytics/results/ba-political-science-y1` | `GET /api/analytics/ba-political-science-y1?user_id=...` | `/graduate-analytics/ba-political-science-y1/simulation` |
| 2 | `/graduate-analytics/results/ba-political-science-y2` | `GET /api/analytics/ba-political-science-y2?user_id=...` | `/graduate-analytics/ba-political-science-y2/simulation` |
| 3 | `/graduate-analytics/results/ba-political-science-y3` | `GET /api/analytics/ba-political-science-y3?user_id=...` | `/graduate-analytics/ba-political-science-y3/simulation` |

### BA Sociology (3-Year)

| Year | Results Route | Analytics API | Simulation Route |
|------|---------------|---------------|------------------|
| 1 | `/graduate-analytics/results/ba-sociology-y1` | `GET /api/analytics/ba-sociology-y1?user_id=...` | `/graduate-analytics/ba-sociology-y1/simulation` |
| 2 | `/graduate-analytics/results/ba-sociology-y2` | `GET /api/analytics/ba-sociology-y2?user_id=...` | `/graduate-analytics/ba-sociology-y2/simulation` |
| 3 | `/graduate-analytics/results/ba-sociology-y3` | `GET /api/analytics/ba-sociology-y3?user_id=...` | `/graduate-analytics/ba-sociology-y3/simulation` |

### BA General (3-Year)

| Year | Results Route | Analytics API | Simulation Route |
|------|---------------|---------------|------------------|
| 1 | `/graduate-analytics/results/ba-general-y1` | `GET /api/analytics/ba-general-y1?user_id=...` | `/graduate-analytics/ba-general-y1/simulation` |
| 2 | `/graduate-analytics/results/ba-general-y2` | `GET /api/analytics/ba-general-y2?user_id=...` | `/graduate-analytics/ba-general-y2/simulation` |
| 3 | `/graduate-analytics/results/ba-general-y3` | `GET /api/analytics/ba-general-y3?user_id=...` | `/graduate-analytics/ba-general-y3/simulation` |

### Mass Communication / JMC (3-Year)

| Year | Results Route | Analytics API | Simulation Route |
|------|---------------|---------------|------------------|
| 1-3 | `/graduate-analytics/results/jmc` | `GET /api/analytics/jmc?user_id=...&academic_year={N}` | `/graduate-analytics/jmc-y{N}/simulation` |

### B.Pharm (4-Year)

| Year | Results Route | Analytics API | Simulation Route |
|------|---------------|---------------|------------------|
| 1 | `/graduate-analytics/results/bpharm-y1` | `GET /api/analytics/bpharm?user_id=...&academic_year=1` | `/graduate-analytics/bpharm-y1/path-stimulation` |
| 2 | `/graduate-analytics/results/bpharm-y2` | `...&academic_year=2` | `/graduate-analytics/bpharm-y2/path-stimulation` |
| 3 | `/graduate-analytics/results/bpharm-y3` | `...&academic_year=3` | `/graduate-analytics/bpharm-y3/path-stimulation` |
| 4 | `/graduate-analytics/results/bpharm` | `...&academic_year=4` | `/graduate-analytics/bpharm/path-stimulation` |

---

## API Endpoint Summary

### Core APIs

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/career-stimulation/questions` | GET | Fetch questions for branch/year |
| `/api/career-stimulation/execute` | POST | Execute assessment, compute signals |
| `/api/profile/create` | POST | Create user profile |
| `/api/context/create` | POST | Create user context |
| `/api/profile/get` | GET | Get user profile |
| `/api/context/get` | GET | Get user context |
| `/api/export-report` | POST | Generate PDF report |

### Analytics APIs (GET)

| Endpoint | Parameters | Returns |
|----------|------------|---------|
| `/api/analytics/bba` | `user_id`, `academic_year` | BBA analytics + AI descriptions |
| `/api/analytics/commerce` | `user_id`, `academic_year` | Commerce analytics + AI |
| `/api/analytics/engineering` | `user_id`, `academic_year`, `branch` | Engineering analytics |
| `/api/analytics/bsc-cs` | `user_id`, `academic_year` | BSc CS analytics |
| `/api/analytics/bsc-bio` | `user_id`, `academic_year` | BSc Biotech analytics |
| `/api/analytics/bsc-math` | `user_id`, `academic_year` | BSc Math analytics |
| `/api/analytics/bsc-physics` | `user_id`, `academic_year` | BSc Physics analytics |
| `/api/analytics/bsc-chemistry` | `user_id`, `academic_year` | BSc Chemistry analytics |
| `/api/analytics/bsc-biology` | `user_id`, `academic_year` | BSc Biology analytics |
| `/api/analytics/ba-psychology-y{N}` | `user_id` | BA Psychology Y{N} analytics |
| `/api/analytics/ba-political-science-y{N}` | `user_id` | BA Political Science Y{N} analytics |
| `/api/analytics/ba-sociology-y{N}` | `user_id` | BA Sociology Y{N} analytics |
| `/api/analytics/ba-general-y{N}` | `user_id` | BA General Y{N} analytics |
| `/api/analytics/jmc` | `user_id`, `academic_year` | JMC analytics |
| `/api/analytics/bpharm` | `user_id`, `academic_year` | B.Pharm analytics |
| `/api/analytics/bca` | `user_id`, `academic_year` | BCA analytics |
| `/api/analytics/graduate-descriptions` | `user_id`, `academic_year`, `stream` | Generic AI descriptions |

### Career Stimulation APIs (Path Generation)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/career-stimulation/bba-y{N}/options` | GET | Get eligible BBA paths for year |
| `/api/career-stimulation/bba-y{N}` | GET | Generate AI slides for selected path |
| `/api/career-stimulation/commerce-y{N}/options` | GET | Get eligible Commerce paths |
| `/api/career-stimulation/commerce-y{N}` | GET | Generate Commerce path slides |
| `/api/career-stimulation/bpharm-y{N}` | GET | Generate B.Pharm path slides |
| `/api/career-stimulation/engineering-y3` | GET | Generate Engineering Y3 path slides |
| `/api/career-stimulation/engineering-y3/options` | GET | Get eligible Engineering Y3 paths |

### Career Paths APIs (AI-Generated)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/career-paths/bsc-chemistry` | GET | Generate BSc Chemistry career paths |
| `/api/career-paths/bsc-biology` | GET | Generate BSc Biology career paths |
| `/api/career-paths/bsc-math` | GET | Generate BSc Math career paths |
| `/api/career-paths/bsc-physics` | GET | Generate BSc Physics career paths |
| `/api/career-paths/bsc-cs` | GET | Generate BSc CS career paths |
| `/api/career-paths/generate` | POST | Generic path generation |
| `/api/career-paths/generate-personalized` | POST | Personalized path generation |
| `/api/career-paths/simulate` | POST | Path simulation |
| `/api/career-paths/tree` | GET | Career path tree structure |

### AI Discovery APIs

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/ai/bba-y1/discover-path` | POST | AI path discovery for BBA Y1 |
| `/api/ai/bba-y2/discover-intention` | POST | AI intention discovery for BBA Y2 |
| `/api/ai/bba-y3/discover-cluster` | POST | AI cluster discovery for BBA Y3 |
| `/api/ai/ba-y{N}/discover-category` | POST | AI category discovery for BA |

---

## Session Storage Keys

| Key | Type | Description |
|-----|------|-------------|
| `graduate-context` | JSON | User's degree/stream/year selections |
| `career-simulation-user-id` | string | UUID for the assessment session |
| `career-simulation-composed-output` | JSON | Raw execution output |
| `career-simulation-execution-id` | string | Execution record ID |
| `career-simulation-academic-year` | string | Academic year (1-4) |

---

## Database Tables (Reference)

| Table | Purpose |
|-------|---------|
| `user_responses` | Stores question responses |
| `user_signal_scores` | Computed signal scores |
| `user_academic_indices` | Academic readiness indices |
| `user_signal_indices` | Cognitive/psychological indices |
| `signal_definitions` | Signal metadata |
| `option_signal_map` | Maps options to signals (delta/weight) |
| `questions` | Question bank |
| `question_options` | Option bank |
| `user_profiles` | User profile data |
| `user_contexts` | User context data |

---

## Quick Reference: Stream → Branch Code Mapping

```typescript
const streamToBranchCode = {
  // Engineering
  'cs_it': 'ENGINEERING',
  'mechanical': 'ENGINEERING',
  'electrical': 'ENGINEERING',
  'electronics': 'ENGINEERING',
  
  // Commerce
  'bcom': 'COMMERCE',
  'bba': 'BBA',
  'ba_economics': 'COMMERCE',
  
  // Science
  'computer_science': 'BSC_CS',
  'biotechnology': 'BSC_BIO',
  'mathematics': 'BSC_MATH',
  'physics': 'BSC_PHYSICS',
  'chemistry': 'BSC_CHEMISTRY',
  'biology': 'BSC_BIOLOGY',
  
  // Arts
  'psychology': 'BA',
  'political_science': 'BA',
  'sociology': 'BA',
  'mass_communication': 'JMC',
  'ba_general': 'BA_GENERAL',
  
  // Pharmacy
  'bpharm': 'BPHARM',
};
```

---

*Document generated: 2026-01-29*  
*Version: 1.0*
