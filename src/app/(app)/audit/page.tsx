import AuditView from '@/components/audit/audit-view';
import { sampleStudent, csDegree } from '@/lib/data';

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Run Degree Audit</h2>
        <p className="text-muted-foreground">
          Check your progress against your degree requirements and get personalized course suggestions.
        </p>
      </div>
      <AuditView student={sampleStudent} degree={csDegree} />
    </div>
  );
}
