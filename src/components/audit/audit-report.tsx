import type { AuditResult } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion } from '@/components/ui/accordion';
import RequirementCategory from './requirement-category';

type AuditReportProps = {
  result: AuditResult;
};

export default function AuditReport({ result }: AuditReportProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Degree Audit Report</CardTitle>
        <CardDescription>
          Cumulative GPA: <span className="font-bold text-primary">{result.gpa.cumulative}</span> | Major GPA: <span className="font-bold text-primary">{result.gpa.major}</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={result.auditedCategories.map(c => c.category.id)} className="w-full">
          {result.auditedCategories.map(cat => (
            <RequirementCategory key={cat.category.id} auditedCategory={cat} />
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
