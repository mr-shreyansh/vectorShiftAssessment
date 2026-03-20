import { mkFormNode } from './nodeFactory';

export const GitlabNode = mkFormNode({
  title: 'GitLab',
  note: 'Read pipelines or repos.',
  fields: [
    { key: 'proj', label: 'Project', init: 'group/proj' },
    { key: 'token', label: 'Token', init: '' },
  ],
  handles: [
    { key: 'cfg', type: 'target', side: 'left' },
    { key: 'out', type: 'source', side: 'right' },
  ],
});
