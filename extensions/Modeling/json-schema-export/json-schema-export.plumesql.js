// @description A JSON Schema object for each table and view: types mapped, NOT NULL columns required, nullable ones allowing null, enums as labels

// For an API that passes the database's rows: each table an object schema under `$defs`, its columns
// as properties (integers, numbers, booleans, strings with their format for a uuid, a date or a
// timestamp, arrays of their items, JSON as any value), a NOT NULL column required and a nullable
// one allowed null, an enum's labels as its values, each comment as the description.

const words = (c) => (c ?? '').split('\n').filter((l) => !/^@[a-z][a-z0-9-]*:/.test(l.trim())).join('\n').trim()
function typeOf(t, enums) {
  const arr = /\[\]$/.exec(t)
  if (arr) return { type: 'array', items: typeOf(t.slice(0, -2), enums) }
  const base = t.replace(/\(.*\)/, '').trim().toLowerCase()
  if (enums.has(base) || enums.has(t)) return { enum: enums.get(base) ?? enums.get(t) }
  if (/^(smallint|integer|bigint|int|int2|int4|int8|smallserial|serial|bigserial)$/.test(base)) return { type: 'integer' }
  // money is not here: PostgreSQL writes it to JSON as text, with its currency sign ("$1,000.00").
  if (/^(numeric|decimal|real|double precision|float4|float8)$/.test(base)) return { type: 'number' }
  if (/^bool(ean)?$/.test(base)) return { type: 'boolean' }
  if (/^jsonb?$/.test(base)) return {}
  if (base === 'uuid') return { type: 'string', format: 'uuid' }
  if (base === 'date') return { type: 'string', format: 'date' }
  if (/^timestamp/.test(base)) return { type: 'string', format: 'date-time' }
  if (/^time/.test(base)) return { type: 'string', format: 'time' }
  return { type: 'string' }
}

/** @type {PlumeSQLExtension} */
export default {
  exports: [
    {
      id: 'json-schema',
      label: 'JSON Schema',
      description: 'A JSON Schema object for each table and view under $defs (JSON Schema 2020-12 keywords).',
      extension: 'json',
      export(objects) {
        const enums = new Map(objects.filter((o) => o.values).flatMap((o) => [[o.name, o.values], [o.schema + '.' + o.name, o.values]]))
        const defs = {}
        for (const t of objects.filter((o) => o.columns && (o.kind === 'table' || o.kind === 'partitioned table' || o.kind === 'view'))) {
          const properties = {}
          for (const c of t.columns) {
            let p = typeOf(c.type, enums)
            if (!c.notNull && p.type) p = { ...p, type: [p.type, 'null'] }
            else if (!c.notNull && p.enum) p = { ...p, enum: [...p.enum, null] }
            if (words(c.comment)) p = { ...p, description: words(c.comment) }
            properties[c.name] = p
          }
          const required = t.columns.filter((c) => c.notNull).map((c) => c.name)
          defs[t.schema + '.' + t.name] = { type: 'object', ...(words(t.comment) ? { description: words(t.comment) } : {}), properties, ...(required.length ? { required } : {}), additionalProperties: false }
        }
        return { text: JSON.stringify({ $defs: defs }, null, 2) + '\n', name: 'schema' }
      }
    }
  ],
  tests: [
    {
      name: 'types, required, null and an enum',
      part: 'exports:json-schema',
      input: [
        { ref: 'shop.status', oid: 9, schema: 'shop', name: 'status', kind: 'type', comment: null, tags: {}, values: ['new', 'paid'] },
        { ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [{ name: 'id', type: 'bigint', notNull: true, default: null, comment: null, tags: {} }, { name: 'paid_at', type: 'timestamp with time zone', notNull: false, default: null, comment: 'When.', tags: {} }, { name: 'state', type: 'shop.status', notNull: true, default: null, comment: null, tags: {} }] }
      ],
      expect: { name: 'schema', text: /"shop\.orders": \{\n      "type": "object",\n      "properties": \{\n        "id": \{\n          "type": "integer"\n        \},\n        "paid_at": \{\n          "type": \[\n            "string",\n            "null"\n          \],\n          "format": "date-time",\n          "description": "When\."\n        \},\n        "state": \{\n          "enum": \[\n            "new",\n            "paid"\n          \]\n        \}\n      \},\n      "required": \[\n        "id",\n        "state"\n      \]/ }
    },
    {
      name: 'a nullable enum allows null, money is text',
      part: 'exports:json-schema',
      input: [
        { ref: 's.mood', oid: 9, schema: 's', name: 'mood', kind: 'type', comment: null, tags: {}, values: ['ok'] },
        { ref: 's.t', oid: 1, schema: 's', name: 't', kind: 'table', comment: null, tags: {}, columns: [{ name: 'm', type: 's.mood', notNull: false, default: null, comment: null, tags: {} }, { name: 'price', type: 'money', notNull: true, default: null, comment: null, tags: {} }] }
      ],
      expect: { text: /"m": \{\n          "enum": \[\n            "ok",\n            null\n          \]\n        \},\n        "price": \{\n          "type": "string"\n        \}/ }
    }
  ]
}
