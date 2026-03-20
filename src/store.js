// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [
      {
        id: 'customInput-1',
        type: 'customInput',
        position: { x: 80, y: 100 },
        data: {
          id: 'customInput-1',
          nodeType: 'customInput',
          inputName: 'input_1',
          inputType: 'Text',
        },
      },
      {
        id: 'text-1',
        type: 'text',
        position: { x: 350, y: 100 },
        data: {
          id: 'text-1',
          nodeType: 'text',
          text: '{{input}}',
        },
      },
      {
        id: 'llm-1',
        type: 'llm',
        position: { x: 620, y: 100 },
        data: {
          id: 'llm-1',
          nodeType: 'llm',
        },
      },
      {
        id: 'customOutput-1',
        type: 'customOutput',
        position: { x: 910, y: 100 },
        data: {
          id: 'customOutput-1',
          nodeType: 'customOutput',
          outputName: 'output_1',
          outputType: 'Text',
        },
      },
    ],
    edges: [],
    nodeIDs: {
      customInput: 1,
      text: 1,
      llm: 1,
      customOutput: 1,
    },
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            node.data = { ...node.data, [fieldName]: fieldValue };
          }
  
          return node;
        }),
      });
    },
  }));
