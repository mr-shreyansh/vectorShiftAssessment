// toolbar.js

import { DraggableNode } from './draggableNode';
import { nodeItems } from './nodes';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {nodeItems.map((n) => (
                    <DraggableNode key={n.type} type={n.type} label={n.label} />
                ))}
            </div>
        </div>
    );
};
