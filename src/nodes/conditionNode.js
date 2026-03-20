import { mkFormNode } from './nodeFactory';

export const ConditionNode = mkFormNode({
  title: 'Condition',
  note: 'Route by a simple rule.',
  fields: [{ key: 'rule', label: 'Rule', init: 'score > 0.7' }],
  handles: [
    { key: 'in', type: 'target', side: 'left' },
    { key: 'yes', type: 'source', side: 'right', top: 35 },
    { key: 'no', type: 'source', side: 'right', top: 70 },
  ],
});
