import { mkFormNode } from './nodeFactory';

export const GithubNode = mkFormNode({
  title: 'GitHub',
  note: 'Fetch code or issues.',
  fields: [
    { key: 'repo', label: 'Repo', init: 'org/repo' },
    { key: 'ref', label: 'Branch', init: 'main' },
  ],
  handles: [
    { key: 'cfg', type: 'target', side: 'left' },
    { key: 'out', type: 'source', side: 'right' },
  ],
});
