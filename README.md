# Ledgerly

> **Don't want to install Python or run a terminal?**  
> If you just want a ready-made offline spreadsheet for UK Self Assessment & Making Tax Digital (MTD) quarterly prep, grab the **UK Sole Trader & Landlord MTD Quarterly Bookkeeping Tracker** (Excel + Google Sheets, GBP `£`-ready, one-time purchase, no subscription).  
> **New Year 50% Off (`$9.50`, reg. `$19` through Jan 1 US time):** [Get the Spreadsheet Version with code NY2027](https://steadykithq.gumroad.com/l/uk-mtd-quarterly-bookkeeping-tracker/NY2027?utm_source=github&utm_medium=readme&utm_campaign=uk_mtd_ny2027)  
> *(Plus more multi-currency small-business templates at [SteadyKit](https://steadykithq.gumroad.com?utm_source=github&utm_medium=readme&utm_campaign=uk_mtd_ny2027).)*

Ledgerly is a local-first workspace concept for UK sole traders and independent workers. It organizes transactions, creates branded invoices, and displays official tax-guidance references alongside industry-specific recordkeeping prompts.

## Run locally

```bash
python3 server.py
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). The app uses Python's standard library and plain HTML, CSS, and JavaScript.

## UK guidance refresh and HMRC APIs

When the United Kingdom or a UK region is selected, the local backend checks a fixed list of GOV.UK Content API pages: Self Assessment, self-employed expenses, National Insurance, VAT registration and rates, and Income Tax. Scotland also requests the GOV.UK Scottish Income Tax guidance page. Results include the source URL and GOV.UK publication update timestamp where available. The backend caches results for one hour; users can explicitly check again. A browser-local snapshot is shown as stale if a live refresh fails.

HMRC also provides APIs for specific Making Tax Digital and tax-account workflows. They are separate from the GOV.UK Content API and are not one endpoint for downloading every current tax rule. Production access to submission/account APIs requires following HMRC's developer, security, and taxpayer-authorisation requirements. This prototype only reads public guidance references; it does not authenticate to an HMRC account or submit tax data.

Only the selected UK region is sent to the local backend. Tax records, business profile, custom prompts, and logo are not sent to GOV.UK. The referenced pages are official guidance, not a machine-readable tax rules engine; the app does not extract tax liability or fill/submit an official return.

## Industry prompts

Choose among baking, rideshare/delivery, trades, pet care, massage/wellness, companionship, creator work, and creative/consulting, or describe a custom line of work. Each profile gets a recordkeeping checklist, and users can add their own questions/prompts. Prompts are organizational aids, not advice about tax treatment or deductibility.

## Language and local conventions

The form-help toggles can show Traditional Chinese and Spanish translations under English field labels. Original English tax terminology stays visible; translations are explanatory, not official HMRC wording. UK and US previews use their respective currency/date formatting and tax-year labels (the UK tax year runs 6 April to 5 April). Changing currencies relabels amounts and does not convert them.

## United States state coverage (prototype)

The state selector includes all 50 states and DC. The US workspace provides IRS federal reference links and the USA.gov state tax-agency directory. A five-item state checklist (income tax, sales/use tax, estimated payments, business nexus, and local rules) is saved separately per selected state and tax year and is included in the downloaded planning summary.

This is **not** a 50-state tax engine. The state directory is a pointer to the official government directory, not 51 verified live state-agency feeds. State income-tax rates, deductions, forms, sales/use taxability, nexus, local taxes, deadlines, and filing eligibility are not fetched or calculated. There is no electronic filing integration. The federal Schedule C preview is only a draft outline; do not file it.

## Other prototype features

- Income and expense ledger with search, filters, delete, and CSV export.
- Branded invoice preview with local logo upload; saving an invoice also records income.
- Tax summary preview, user-entered planning percentage, JSON download, and print view.
- Browser-local storage, sample reset, and data-clearing controls.

## Important limitations

This is not tax-preparation or tax-filing software. It does not calculate official tax liability, determine deductible expenses, connect to HMRC or US government filing services, or submit forms. HMRC guidance is fetched for reference only; confirm current requirements with HMRC, the relevant US state agency, or a qualified tax professional.

All sample transactions are fictional. Records and logos remain in the current browser's local storage; clearing browser data removes them. Currency changes relabel amounts and do not convert them.
