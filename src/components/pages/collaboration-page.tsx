import { HelpCircle, LockKeyhole, Video } from "lucide-react";
import { Notice, PageHeading, Panel, Simulated } from "@/components/shared";

export function CollaborationPage() {
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="RESEARCH PLANNING"
        title="Data & clinical collaboration"
        description="A discussion guide for the supervisor and paediatrician. This page does not claim that any dataset or local cohort is available."
        action={<Simulated>Planning only</Simulated>}
      />
      <Notice tone="warning">
        Candidate sources are unverified. Licences, neonatal suitability,
        labels, access, and sample counts must be checked directly. No real
        patient data should be entered into this prototype.
      </Notice>
      <div className="two-col">
        <Panel
          title="Candidate data sources"
          description="To investigate, not confirmed access."
        >
          <ul className="readable-list">
            <li>
              <strong>babyPose:</strong> a candidate neonatal pose/trajectory
              source cited in the working proposal; verify availability, age
              coverage, annotations, and terms.
            </li>
            <li>
              <strong>SyRIP and MINI-RGBD:</strong> candidate resources for
              transfer-learning or methodological benchmarking; suitability for
              neonatal movement must be established.
            </li>
            <li>
              <strong>Local clinical cohort:</strong> proposed only. Hospital
              access, ethics, consent, data linkage, and feasibility are not
              confirmed.
            </li>
          </ul>
          <p className="chart-caption">
            No sample sizes, licenses, or study findings are asserted here.
          </p>
        </Panel>
        <Panel
          title="Neonatal video requirements"
          description="Protocol decisions for paediatrician and research-team input."
        >
          <div className="research-steps">
            <div>
              <Video />
              <div>
                <strong>Recording conditions</strong>
                <p>
                  Agree camera placement, resolution, frame rate, clip length,
                  lighting, visibility, behavioural state, and handling of
                  occlusion.
                </p>
              </div>
            </div>
            <div>
              <LockKeyhole />
              <div>
                <strong>Ethics and privacy</strong>
                <p>
                  Define consent, de-identification, access roles, secure
                  storage, retention, withdrawal, and permitted secondary use
                  before collecting data.
                </p>
              </div>
            </div>
            <div>
              <HelpCircle />
              <div>
                <strong>Clinical record linkage</strong>
                <p>
                  Decide whether videos can be ethically and legally linked to
                  birth history and longitudinal follow-up; this remains
                  unresolved.
                </p>
              </div>
            </div>
          </div>
        </Panel>
      </div>
      <div className="two-col">
        <Panel title="Labels and longitudinal follow-up">
          <ul className="readable-list">
            <li>
              Define each component’s target independently: keypoint
              annotations, movement categories, examination measures, or a
              separately specified later outcome.
            </li>
            <li>
              Do not substitute movement labels for developmental outcomes or
              treat neonatal movement as an autism diagnosis.
            </li>
            <li>
              Agree who labels, how disagreements are resolved, when follow-up
              occurs, and what outcome instruments are appropriate.
            </li>
            <li>
              Confirm expected attrition, missingness, and whether enough
              neonates can be followed for defensible validation.
            </li>
          </ul>
        </Panel>
        <Panel title="Questions for paediatrician and supervisor">
          <div className="meeting-questions">
            {[
              [
                "Which clinical question is most useful?",
                "Agree the intended decision-support question without promising diagnostic or predictive performance.",
              ],
              [
                "Which candidate datasets can actually be accessed?",
                "Confirm source, licence, neonatal age range, annotations, image/video rights, and data quality.",
              ],
              [
                "What outcome labels and timing are feasible?",
                "Separate movement observations, clinical assessments, and longitudinal developmental outcomes.",
              ],
              [
                "Which recording protocol is acceptable?",
                "Agree infant state, positioning, recording duration, equipment, and stop criteria.",
              ],
              [
                "What governance approvals are required?",
                "Confirm ethics review, hospital authorization, consent, de-identification, storage, and data sharing.",
              ],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </Panel>
      </div>
      <p className="source-note">
        Confirmed for this frontend: only synthetic data and a local-only video
        preview are implemented. All candidate datasets and cohort plans remain
        unverified or unresolved.
      </p>
    </div>
  );
}
