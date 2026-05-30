export interface ValidationIssue<Code extends string = string> {
  readonly code: Code;
  readonly message: string;
  readonly expected?: string;
  readonly received?: string;
}

export class ValidationError<Code extends string = string> extends Error {
  readonly issues: readonly ValidationIssue<Code>[];

  constructor(message: string, issues: readonly ValidationIssue<Code>[]) {
    super(message);
    this.name = 'ValidationError';
    this.issues = issues;
  }
}
