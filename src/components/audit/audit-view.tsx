'use client';

import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Bot, FileCheck2, Loader2, Sparkles } from 'lucide-react';

import { runAudit } from '@/lib/actions';
import type { Student, Degree, FullAuditResponse } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AuditReport from './audit-report';
import AiCourseSuggestions from './ai-course-suggestions';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

type AuditViewProps = {
  student: Student;
  degree: Degree;
};

const initialState: (FullAuditResponse & { error?: undefined }) | { error: string } = {
  error: 'initial'
};


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Running Audit...
        </>
      ) : (
        <>
          <FileCheck2 className="mr-2 h-4 w-4" />
          Run Audit
        </>
      )}
    </Button>
  );
}

export default function AuditView({ student, degree }: AuditViewProps) {
  const runAuditWithData = runAudit.bind(null, student, degree);
  const [state, formAction] = useFormState(runAuditWithData, initialState);

  return (
    <div className="space-y-6">
      {state.error === 'initial' && (
        <Card className="text-center">
            <CardHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Ready to Check Your Progress?</CardTitle>
                <CardDescription>Click the button below to generate your degree audit. This will compare your completed and planned courses against your degree requirements.</CardDescription>
            </CardHeader>
            <CardContent>
                <form action={formAction}>
                    <SubmitButton />
                </form>
            </CardContent>
        </Card>
      )}

      {state.error && state.error !== 'initial' && (
        <Alert variant="destructive">
          <Bot className="h-4 w-4" />
          <AlertTitle>Audit Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      
      {!state.error && (
        <>
            <form action={formAction} className="text-center mb-6">
                <SubmitButton />
            </form>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <AuditReport result={state.auditResult} />
                </div>
                <div>
                    <AiCourseSuggestions suggestions={state.aiSuggestions} />
                </div>
            </div>
        </>
      )}
    </div>
  );
}
