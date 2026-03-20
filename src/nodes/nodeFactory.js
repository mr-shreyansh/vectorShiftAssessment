import { useEffect, useState } from 'react';
import { useStore } from '../store';
import { NodeShell } from './nodeShell';

const getInitValue = (field, id, data) => {
  let initValue = field.init;

  if (typeof field.init === 'function') {
    initValue = field.init(id, data);
  }

  if (data && data[field.key] !== undefined) {
    return data[field.key];
  }

  if (initValue !== undefined) {
    return initValue;
  }

  return '';
};

const buildInitialVals = (fields, id, data) => {
  const next = {};

  fields.forEach((field) => {
    next[field.key] = getInitValue(field, id, data);
  });

  return next;
};

const buildHandles = (id, handles) => {
  return handles.map((h) => {
    return {
      ...h,
      id: `${id}-${h.key}`,
    };
  });
};

export const mkFormNode = (cfg) => {
  return function FormNode({ id, data }) {
    const save = useStore((s) => s.updateNodeField);
    const [vals, setVals] = useState(() => buildInitialVals(cfg.fields, id, data));

    useEffect(() => {
      const keys = Object.keys(vals);

      keys.forEach((key) => {
        const value = vals[key];
        save(id, key, value);
      });
    }, [id, vals, save]);

    const onFieldChange = (key, value) => {
      setVals((prev) => {
        const next = {
          ...prev,
        };

        next[key] = value;
        return next;
      });
    };

    const fields = cfg.fields.map((f) => {
      const value = vals[f.key];

      return {
        ...f,
        value,
        onChange: (e) => {
          onFieldChange(f.key, e.target.value);
        },
      };
    });

    const handles = buildHandles(id, cfg.handles);

    return (
      <NodeShell
        title={cfg.title}
        note={cfg.note}
        fields={fields}
        handles={handles}
      />
    );
  };
};

export const mkViewNode = (cfg) => {
  return function ViewNode({ id }) {
    const handles = buildHandles(id, cfg.handles);

    return <NodeShell title={cfg.title} note={cfg.note} handles={handles} />;
  };
};
