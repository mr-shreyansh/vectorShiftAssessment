import { mkFormNode } from './nodeFactory';

export const AIRouteNode = mkFormNode({
  title: 'AI Route',
  note: 'Pick model path.',
  fields: [
    {
      key: 'mode',
      label: 'Mode',
      type: 'select',
      init: 'latency',
      opts: [
        { label: 'Latency', value: 'latency' },
        { label: 'Quality', value: 'quality' },
        { label: 'Cost', value: 'cost' },
      ],
    },
  ],
  handles: [
    { key: 'in', type: 'target', side: 'left' },
    { key: 'fast', type: 'source', side: 'right', top: 25 },
    { key: 'smart', type: 'source', side: 'right', top: 50 },
    { key: 'cheap', type: 'source', side: 'right', top: 75 },
  ],
});
