// textNode.js

import { mkFormNode } from './nodeFactory';

export const TextNode = mkFormNode({
  title: 'Text',
  fields: [
    {
      key: 'text',
      label: 'Text',
      init: '{{input}}',
    },
  ],
  handles: [{ key: 'output', type: 'source', side: 'right' }],
});
