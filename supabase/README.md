# Reviews backend (Supabase)

Project: `figure-skating-academy` (ref `rnzdygazxasvojamcqwn`, eu-central-1), free plan.

- Table `public.reviews`: every review sent from the site. `status` = pending / approved / rejected.
  The public key can read only approved rows and only the public columns (no phone, no IP).
- Table `public.review_settings`: moderation password (sha256) and the salt for IP hashes. Service role only.
- `functions/submit-review`: takes the form, stores the review as `pending`.
  Limits: one review per phone number and per browser every 7 days (rejected ones count too),
  at most 3 reviews from one network (IP) every 7 days, honeypot field, form sent faster than 4 s is refused.
- `functions/review-admin`: list / approve / reject / reply / delete, needs the moderation password.
  Page: `/a/ru/reviews/moderation/` (noindex, not linked from the menu).
- Schema: `migrations.sql`.
- `.github/workflows/reviews-keepalive.yml` reads the table every 3 days: free projects pause after 7 days without requests.

Change the moderation password (SQL editor in Supabase):

```sql
update public.review_settings set admin_key_hash = encode(extensions.digest('NEW PASSWORD', 'sha256'), 'hex');
```

Deploy a function after editing: `supabase functions deploy submit-review --no-verify-jwt` (same for `review-admin`).
