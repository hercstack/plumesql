// @description Foreign keys that no index starts with, so a delete from the referenced table reads the referencing table whole

// When a row of `customers` is deleted (or its key updated), PostgreSQL checks `orders` for rows
// that reference it. Without an index whose first columns are the foreign key's, that check reads
// all of `orders`, once per row deleted. This lens marks the foreign key's first column, and
// leaves small tables alone when you say how small (minRows, read from the statistics).

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'minRows', kind: 'number', label: 'Leave out tables with fewer rows than', default: 0, description: 'A table the statistics count fewer rows in is not marked; 0 marks every one. Needs the statistics read.' }
  ],
  lenses: [
    {
      id: 'unindexed-foreign-keys',
      label: 'Foreign key without an index',
      description: 'A foreign key that no index starts with: each delete from the referenced table, or change of its key, reads this table whole.',
      annotate(objects, ctx) {
        const minRows = Number(ctx.options.minRows) || 0
        const out = []
        for (const o of objects) {
          if (!o.foreignKeys) continue
          if (minRows && o.stats && typeof o.stats.rows === 'number' && o.stats.rows < minRows) continue
          for (const fk of o.foreignKeys) {
            const covered = (o.indexes ?? []).some((ix) => fk.columns.every((c, i) => ix.keys[i] === c))
            if (covered) continue
            const target = fk.references.schema + '.' + fk.references.table
            out.push({
              object: o.ref,
              column: fk.columns[0],
              badge: 'no index',
              color: 'amber',
              severity: 'warning',
              text: 'No index starts with ' + fk.columns.join(', ') + ': deleting from ' + target + ' or changing its key reads all of ' + o.name + '.'
            })
          }
        }
        return out
      }
    }
  ],
  tests: [
    {
      name: 'a foreign key no index leads with is marked',
      part: 'lenses:unindexed-foreign-keys',
      input: [{ ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [{ name: 'customer_id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }], foreignKeys: [{ columns: ['customer_id'], references: { schema: 'shop', table: 'customers', columns: ['id'] } }], indexes: [{ name: 'orders_pkey', keys: ['id'], unique: true, method: 'btree' }] }],
      expect: [{ object: 'shop.orders', column: 'customer_id', badge: 'no index' }]
    },
    {
      name: 'an index that starts with it covers it',
      part: 'lenses:unindexed-foreign-keys',
      input: [{ ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [{ name: 'customer_id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }], foreignKeys: [{ columns: ['customer_id'], references: { schema: 'shop', table: 'customers', columns: ['id'] } }], indexes: [{ name: 'orders_customer_idx', keys: ['customer_id', 'created_at'], unique: false, method: 'btree' }] }],
      expect: []
    },
    {
      name: 'a small table is left out when minRows says so',
      part: 'lenses:unindexed-foreign-keys',
      options: { minRows: 1000 },
      input: [{ ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {}, stats: { rows: 12 }, columns: [{ name: 'customer_id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }], foreignKeys: [{ columns: ['customer_id'], references: { schema: 'shop', table: 'customers', columns: ['id'] } }] }],
      expect: []
    }
  ]
}
