# Halo PSA Integration Notes

Priority 2: Improve existing customer experience.

## Practical integrations
- Prominent "Client Support" / portal link (Halo self-service portal URL)
- Forms that create tickets via Halo API (requires API credentials, server function or Cloudflare Function)
- Onboarding checklists or status views (API)
- SSO if Entra ID is in use
- Knowledge base links

## Implementation notes
- Start with simple deep links and clear support paths (highest ROI, lowest complexity)
- For API: use OAuth client credentials, store secrets in Cloudflare, proxy requests if needed to avoid exposing credentials
- Consider MSPortal.ai or similar if full branded portal overlay is desired later

See Halo docs for API: create application under Configuration > Integrations > HaloPSA API.
