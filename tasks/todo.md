## Contact form improvements

- [x] Add Topic select, optional Company & Phone
- [x] Clearer subtitle, fix Message label, autocomplete
- [x] Dynamic email subject from topic; `?topic=` prefill
- [x] Prefill-friendly CTAs from AWS pages
- [x] Verify `bun run build`

## Review

- Form now collects: Name*, Email*, Company, Phone, Topic*, Message*
- Email subject becomes `Contact: {topic label} — Kometsoft`
- AWS CTAs use `/?topic=aws#contact-us` (migration pages use `topic=migration`)
- Build: 19 pages OK
