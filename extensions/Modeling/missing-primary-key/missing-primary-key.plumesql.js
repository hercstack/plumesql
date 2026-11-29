// @description Tables without a primary key, marked on diagrams, dictionaries and the object tree

// A table without a primary key cannot be replicated logically row by row, an ORM cannot address
// its rows, and an UPDATE or a DELETE of one row has to say which by every column. This lens marks
// every such table (a partitioned table too) with an amber badge.

/** @type {PlumeSQLExtension} */
export default {
  lenses: [
    {
      id: 'missing-primary-key',
      label: 'Missing primary key',
      description: 'Tables without a primary key: logical replication, ORMs and updates by row need one.',
      annotate(objects) {
        return objects
          .filter((o) => (o.kind === 'table' || o.kind === 'partitioned table') && !o.primaryKey)
          .map((o) => ({ object: o.ref, badge: 'no PK', color: 'amber', severity: 'warning', text: 'This table has no primary key.' }))
      }
    }
  ],
  tests: [
    {
      name: 'a table without a key is marked',
      part: 'lenses:missing-primary-key',
      input: [{ ref: 'public.log', oid: 1, schema: 'public', name: 'log', kind: 'table', comment: null, tags: {}, columns: [] }],
      expect: [{ object: 'public.log', badge: 'no PK', color: 'amber' }]
    },
    {
      name: 'a table with a key, and a view, are not',
      part: 'lenses:missing-primary-key',
      input: [
        { ref: 'public.t', oid: 2, schema: 'public', name: 't', kind: 'table', comment: null, tags: {}, primaryKey: ['id'], columns: [] },
        { ref: 'public.v', oid: 3, schema: 'public', name: 'v', kind: 'view', comment: null, tags: {}, columns: [] }
      ],
      expect: []
    }
  ]
}
