// llmNode.js

import { mkViewNode } from './nodeFactory';

export const LLMNode = mkViewNode({
  title: 'LLM',
  note: 'Prompt in, response out.',
  handles: [
    { key: 'system', type: 'target', side: 'left', top: 33 },
    { key: 'prompt', type: 'target', side: 'left', top: 67 },
    { key: 'response', type: 'source', side: 'right' },
  ],
});
