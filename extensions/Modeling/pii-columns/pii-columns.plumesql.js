// @description Columns with a @pii tag in their comment, or whose name contains a word from a list (email, phone, iban...)

// A column is marked when its comment carries a `@pii:` tag (`@pii: email`), or, unless you
// switch that off (tagOnly), when its name contains one of the patterns: email, phone, iban, oib,
// jmbg and the rest of the list in the options, which you change to your own words.

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'patterns', kind: 'text', label: 'Name patterns', default: 'email, e_mail, phone, mobile, iban, oib, jmbg, ssn, passport, address, birth, first_name, last_name, surname', description: 'Words a column name may contain to look like personal data, separated by commas.' },
    { key: 'tagOnly', kind: 'choice', label: 'Only tagged columns', default: 'no', options: ['no', 'yes'], description: 'yes: only columns whose comment has a @pii tag.' }
  ],
  lenses: [
    {
      id: 'pii-columns',
      label: 'Personal data',
      description: 'Columns with a @pii tag in their comment, or whose name contains a word of the patterns option.',
      annotate(objects, ctx) {
        const patterns = String(ctx.options.patterns ?? '').split(',').map((p) => p.trim().toLowerCase()).filter(Boolean)
        const tagOnly = ctx.options.tagOnly === 'yes'
        const out = []
        for (const o of objects) {
          let n = 0
          for (const c of o.columns ?? []) {
            const tag = c.tags.pii
            const hit = tag === undefined && !tagOnly ? patterns.find((p) => c.name.toLowerCase().includes(p)) : undefined
            if (tag === undefined && !hit) continue
            n++
            out.push({ object: o.ref, column: c.name, badge: 'PII', color: 'violet', text: tag !== undefined ? 'Tagged personal data' + (tag ? ': ' + tag : '') + '.' : 'Its name looks like personal data (' + hit + ').' })
          }
          if (n) out.push({ object: o.ref, badge: 'PII ' + n, color: 'violet', text: n + ' column' + (n === 1 ? '' : 's') + ' of personal data.' })
        }
        return out
      }
    }
  ],
  tests: [
    {
      name: 'a tagged column and a column named like personal data',
      part: 'lenses:pii-columns',
      input: [{ ref: 'shop.customers', oid: 1, schema: 'shop', name: 'customers', kind: 'table', comment: null, tags: {}, columns: [{ name: 'contact', type: 'text', notNull: false, default: null, comment: null, tags: { pii: 'email' } }, { name: 'phone_number', type: 'text', notNull: false, default: null, comment: null, tags: {} }, { name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }],
      expect: [{ column: 'contact', text: 'Tagged personal data: email.' }, { column: 'phone_number', badge: 'PII' }, { object: 'shop.customers', badge: 'PII 2' }]
    },
    {
      name: 'tagOnly leaves the names alone',
      part: 'lenses:pii-columns',
      options: { tagOnly: 'yes' },
      input: [{ ref: 'shop.customers', oid: 1, schema: 'shop', name: 'customers', kind: 'table', comment: null, tags: {}, columns: [{ name: 'phone_number', type: 'text', notNull: false, default: null, comment: null, tags: {} }] }],
      expect: []
    }
  ]
}
