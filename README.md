# Mount Pleasant West | Team Arora

Next.js landing page and buyer guides for `mountpleasantmattamy.com`. Run `npm ci` and `npm run dev` locally. Use `npm run build` and `npm run start` for a production-mode preview.

## Project content

[Mattamy’s project page](https://mattamyhomes.com/ontario/gta/brampton/mount-pleasant-west) was reviewed December 1, 2026. It lists the community and sales office as coming soon and announces WideLot® townhomes and detached homes. The buyer guides link to the builder, GO Transit, Brampton and Orchard Park as applicable. Photography is the lifestyle imagery shown on the builder's project page and is labelled as such. The source status is listed in `lib/site.ts` and covered by the release guide.

The public pages use the apex domain for canonical URLs and social metadata. The robots route points to the sitemap, which enumerates the landing page, location, articles, blog and privacy policy. The enquiry status route is noindex. GA4/GTM and Ads are optional at build time. Hosting should redirect the www alias to the apex while preserving query parameters.

## Enquiries

Configure the four server-only settings in [the environment template](.env.example). The route reuses Navera’s shared, private **Leads / Sheet1** intake and its existing A:AN mapping. Project is `mount-pleasant-west-mattamy` and Domain is `mountpleasantmattamy.com`. Traffic UTM values are read from the actual visit. The form keeps enquiry permission in Additional Answers and leaves email and SMS marketing consent off.

Example final URL for a Google Search ad:

```
https://mountpleasantmattamy.com/?utm_source=google&utm_medium=paid_search&utm_campaign=mount_pleasant_west
```

The response confirms success only when Google confirms one appended row. Stable IDs and temporary in-process deduplication cover immediate retries on the same instance. A timeout following a completed write can still produce a duplicate on another instance. Review Lead ID when reconciling records. The form uses the shared Sheet intake for any existing Zapier handoff. Verify filtering for Test rows, the Zap run, and the Follow Up Boss contact and inquiry before running a real test.

## Google measurement

Configure the site-specific values in [the environment template](.env.example) before building. For Search Console HTML meta verification, provide the token in `GOOGLE_SITE_VERIFICATION` and submit `/sitemap.xml`.

- With `NEXT_PUBLIC_GTM_ID`, publish a Google tag for GA4, an Ads Conversion Linker, and the Google Ads lead conversion in that container. Use the custom event `generate_lead` for the GA4 event and Ads conversion, and map the data-layer `transaction_id` to the Google Ads transaction ID. Configure Google Consent Mode checks for the tags.
- Without a GTM container ID, the site can load GA4 and Google Ads directly from their IDs. Direct Ads lead conversion also requires the conversion label. Use a single primary Ads lead action if you also import the GA4 event.
- Google tags load after the visitor allows measurement. The browser emits a lead event after a confirmed enquiry response. Submissions named TEST and the native no-JavaScript fallback produce no browser conversion. Tag Assistant can verify consent and the published tags independently of the Sheet and CRM.

References: [Google consent setup](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic), [Google conversion measurement](https://developers.google.com/tag-platform/devguides/conversions).
