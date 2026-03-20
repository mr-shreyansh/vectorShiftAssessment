// inputNode.js

import { mkFormNode } from './nodeFactory';

export const InputNode = mkFormNode({
  title: 'Input',
  fields: [
    {
      key: 'inputName',
      label: 'Name',
      init: (id) => id.replace('customInput-', 'input_'),
    },
    {
      key: 'inputType',
      label: 'Type',
      type: 'select',
      init: 'Text',
      opts: [
        { label: 'Text', value: 'Text' },
        { label: 'File', value: 'File' },
      ],
    },
  ],
  handles: [{ key: 'value', type: 'source', side: 'right' }],
});
