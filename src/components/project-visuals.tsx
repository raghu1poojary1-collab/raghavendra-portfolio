import {
  Activity,
  AlertTriangle,
  Award,
  Check,
  Eye,
  FileSearch,
  FileText,
  HeartPulse,
  Mic,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import type { ComponentType } from "react";

export function MediPulseVisual() {
  return (
    <div
      className="medipulse-visual"
      role="img"
      aria-label="MediPulse real-time healthcare availability platform connecting patient search, WebSocket updates, and hospital capacity"
    >
      <div className="medipulse-header">
        <span className="medipulse-badge"><HeartPulse aria-hidden="true" />MEDIPULSE // LIVE</span>
        <span className="medipulse-langs">10 LANGUAGES · RTL · SOS</span>
      </div>
      <div className="medipulse-grid">
        <div className="medipulse-node medipulse-patient">
          <small>Patient Portal</small>
          <strong><Mic aria-hidden="true" />Voice &amp; Map Search</strong>
          <span>Prescription OCR · QR Hub</span>
        </div>
        <div className="medipulse-channel" aria-hidden="true">
          <span className="medipulse-pulse-line"><i /></span>
          <span className="medipulse-ws-tag">STOMP / WS</span>
        </div>
        <div className="medipulse-node medipulse-hospital">
          <small>Spring Boot 3.3.4</small>
          <strong><Activity aria-hidden="true" />Live Availability</strong>
          <div className="medipulse-metrics">
            <span><i>✓</i>Doctor On Duty</span>
            <span><i>✓</i>Rx In Stock</span>
          </div>
        </div>
      </div>
      <div className="medipulse-footer">
        <span><ShieldCheck aria-hidden="true" />Resilience4j + Outbox</span>
        <span>@Version Optimistic Lock</span>
      </div>
    </div>
  );
}

export function DeepScanVisual() {
  return (
    <div
      className="deepscan-visual"
      role="img"
      aria-label="DeepScan analyzing uploaded media through Express API and Flask ML microservice to detect synthetic manipulation"
    >
      <div className="deepscan-input">
        <span className="deepscan-head"><strong>DEEPSCAN</strong><small>Up to 50MB</small></span>
        <span className="deepscan-frame" aria-hidden="true">
          <i className="deepscan-corners" />
          <ScanLine className="deepscan-icon" strokeWidth={1.35} />
          <i className="deepscan-sweep" />
        </span>
        <span className="deepscan-meta">Image / Video Payload</span>
      </div>

      <div className="deepscan-pipe" aria-hidden="true">
        <span className="deepscan-line"><i /></span>
        <span className="deepscan-service"><small>Flask + Gunicorn</small><strong>ML Inference</strong></span>
      </div>

      <div className="deepscan-result">
        <span className="deepscan-verdict"><ShieldAlert aria-hidden="true" />Artifact Analysis</span>
        <strong className="deepscan-score">94.2% Confidence</strong>
        <div className="deepscan-bars">
          <span><small>Spatial</small><strong>Checked</strong></span>
          <span><small>GAN Trace</small><strong>Verified</strong></span>
        </div>
        <span className="deepscan-db"><i />JWT + MySQL 8.0 Logged</span>
      </div>
    </div>
  );
}

export function SkillBridgeVisual() {
  return (
    <div
      className="skillbridge-visual"
      role="img"
      aria-label="SkillBridge parsing a resume, running weighted role-skill scoring, and generating a career roadmap"
    >
      <div className="skillbridge-topbar">
        <span className="skillbridge-dots" aria-hidden="true"><i /><i /><i /></span>
        <strong>SKILLBRIDGE</strong>
        <small>SPRING BOOT · JUNIT</small>
      </div>
      <div className="skillbridge-stage">
        <div className="skillbridge-card">
          <FileSearch aria-hidden="true" strokeWidth={1.5} />
          <div>
            <small>ResumeParserController</small>
            <strong>Parsed 18 Core Skills</strong>
          </div>
        </div>
        <span className="skillbridge-flow" aria-hidden="true"><i /></span>
        <div className="skillbridge-scoring">
          <div className="skillbridge-score-head">
            <span>ScoringService</span>
            <strong>82% Match</strong>
          </div>
          <div className="skillbridge-bar"><i /></div>
          <div className="skillbridge-gaps">
            <span><Check aria-hidden="true" />Java / Spring</span>
            <span><Check aria-hidden="true" />SQL Schema</span>
            <span><Award aria-hidden="true" />Roadmap Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SleepSenseVisual() {
  return (
    <div
      className="sleepsense-visual"
      role="img"
      aria-label="SleepSense tracking 68 facial landmarks in real time to compute Eye Aspect Ratio and trigger drowsiness alerts"
    >
      <div className="sleepsense-topbar">
        <span><Eye aria-hidden="true" />FACE-API.JS · 68-PT LANDMARKS</span>
        <strong>LIVE EAR MONITOR</strong>
      </div>
      <div className="sleepsense-body">
        <div className="sleepsense-reticle" aria-hidden="true">
          <span className="sleepsense-eye-box">
            <i />
            <Eye strokeWidth={1.4} />
          </span>
          <small>TinyFaceDetector</small>
        </div>
        <div className="sleepsense-telemetry">
          <div className="sleepsense-ear">
            <small>Eye Aspect Ratio</small>
            <strong>0.29 EAR</strong>
            <span>Threshold 0.25 · Multi-cam</span>
          </div>
          <div className="sleepsense-alert">
            <span><AlertTriangle aria-hidden="true" />Fatigue Guard</span>
            <span><Volume2 aria-hidden="true" />Web Audio Alarm</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResumeAnalyzerVisual() {
  return (
    <div
      className="resume-analyzer-visual"
      role="img"
      aria-label="Smart AI Resume Analyzer extracting PDF and DOCX text, evaluating role fit with Gemini and NLP, and surfacing ATS score and skill recommendations"
    >
      <div className="ra-input">
        <span className="ra-head"><strong>RESUME.PDF</strong><small>PDF / DOCX</small></span>
        <div className="ra-doc" aria-hidden="true">
          <FileText strokeWidth={1.4} />
          <span>Text &amp; Section Extraction</span>
        </div>
        <span className="ra-meta">pdfminer · spaCy · NLTK</span>
      </div>

      <div className="ra-pipe" aria-hidden="true">
        <span className="ra-line"><i /></span>
        <span className="ra-engine"><Sparkles /><strong>Gemini AI</strong><small>Role Analysis</small></span>
      </div>

      <div className="ra-output">
        <span className="ra-tag">ATS &amp; Role Readiness</span>
        <strong className="ra-score">88% Match</strong>
        <div className="ra-pills">
          <span><Check aria-hidden="true" />Skills Mapped</span>
          <span><Check aria-hidden="true" />Gap Insights</span>
        </div>
        <span className="ra-footer"><i />Streamlit · SQLAlchemy · Docker</span>
      </div>
    </div>
  );
}

const projectVisuals = {
  medipulse: MediPulseVisual,
  deepscan: DeepScanVisual,
  skillbridge: SkillBridgeVisual,
  sleepsense: SleepSenseVisual,
  resumeAnalyzer: ResumeAnalyzerVisual,
} satisfies Record<string, ComponentType>;

export type ProjectVisualId = keyof typeof projectVisuals;

export function ProjectVisual({ visual }: { visual: ProjectVisualId }) {
  const Visual = projectVisuals[visual];
  if (!Visual) return null;

  return <Visual />;
}
