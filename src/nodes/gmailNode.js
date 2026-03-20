import { mkFormNode } from './nodeFactory';

export const GmailNode = mkFormNode({
  title: 'Gmail',
  note: 'Send a generated email.',
  fields: [
    { key: 'to', label: 'To', init: 'team@company.com' },
    { key: 'subj', label: 'Subject', init: 'Update' },
  ],
  handles: [
    { key: 'body', type: 'target', side: 'left' },
    { key: 'sent', type: 'source', side: 'right' },
  ],
});
