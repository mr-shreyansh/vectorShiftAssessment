// outputNode.js

import { mkFormNode } from './nodeFactory';

export const OutputNode = mkFormNode({
  title: 'Output',
  fields: [
    {
      key: 'outputName',
      label: 'Name',
      init: (id) => id.replace('customOutput-', 'output_'),
    },
    {
      key: 'outputType',
      label: 'Type',
      type: 'select',
      init: 'Text',
      opts: [
        { label: 'Text', value: 'Text' },
        { label: 'Image', value: 'Image' },
      ],
    },
  ],
  handles: [{ key: 'value', type: 'target', side: 'left' }],
});
