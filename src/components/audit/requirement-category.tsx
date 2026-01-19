import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import type { AuditedCategory, AuditStatus } from '@/lib/types';
import { courseCatalog } from '@/lib/data';

type RequirementCategoryProps = {
  auditedCategory: AuditedCategory;
};

function StatusIcon({ status }: { status: AuditStatus }) {
  if (status === 'met') {
    return <CheckCircle2 className="h-5 w-5 text-green-500" />;
  }
  if (status === 'in-progress') {
    return <Clock className="h-5 w-5 text-yellow-500" />;
  }
  return <Circle className="h-5 w-5 text-muted-foreground" />;
}

export default function RequirementCategory({ auditedCategory }: RequirementCategoryProps) {
  return (
    <AccordionItem value={auditedCategory.category.id}>
      <AccordionTrigger>
        <div className="flex items-center gap-3">
            <StatusIcon status={auditedCategory.isMet ? 'met' : 'unmet'} />
            <span className="text-lg font-semibold">{auditedCategory.category.name}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <ul className="space-y-3 pl-8">
          {auditedCategory.auditedRequirements.map(req => (
            <li key={req.requirement.id} className="flex flex-col">
              <div className="flex items-center gap-3">
                <StatusIcon status={req.status} />
                <div className='flex-1'>
                  <p className="font-medium">{req.requirement.description}</p>
                  <p className="text-sm text-muted-foreground">{req.notes}</p>
                </div>
              </div>
              {req.fulfillingCourses.length > 0 && (
                <div className="pl-8 pt-2 flex flex-wrap gap-2">
                  {req.fulfillingCourses.map(c => {
                    const course = courseCatalog.find(catC => catC.id === c.courseId);
                    return (
                      <Badge key={c.courseId} variant="secondary" className="font-normal">
                        <span className="font-code">{c.courseId}</span> ({c.grade})
                      </Badge>
                    );
                  })}
                </div>
              )}
            </li>
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}
