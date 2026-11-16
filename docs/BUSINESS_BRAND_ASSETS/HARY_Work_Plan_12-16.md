# HARY: work plan for folders 12–16

Status: **completed 2026-11.** Placeholders were used for all missing details (legal entity, designer, jurisdiction, approvers); only the logo set is in 14 as approved.
Rules that apply to every step:
- **Real only:** no invented legal facts, signatures, search results or approvals.
- **Labelled templates:** anything that needs a signature or a lawyer is a template marked `TEMPLATE – AWAITING LEGAL REVIEW`.
- **Same system:** everything uses the existing document frame (Word builder), the same naming (`HARY_[Asset]_[Detail]_v01`) and the same brand rules.
- **Studio rule:** every new editable template is added to the Brand Studio in the same step.
- **Index:** every step ends by updating the asset index (CSV, XLSX), the status register and the hub.

---

## 12 Licences and legal documentation

**Goal:** a complete record of rights. Real facts go in now; everything else is a clearly labelled template.

| Step | Folder | What is produced | Real or template |
|---|---|---|---|
| 12.1 | 01/Logo_Ownership_Declaration | Logo ownership declaration (.docx): parties, the asset (Grounded Circle plus wordmark, with the master file path), date and signature blocks | Template, awaiting signature |
| 12.2 | 01/Brand_Identity_Ownership | Brand identity ownership schedule (.docx): a list of every owned element (symbol, wordmark, colours, Ground Line, Crop, Symbol Frame, icon set, templates) with file locations | The schedule is factual; the declaration needs signing |
| 12.3 | 01/Intellectual_Property_Assignment | IP assignment (.docx) from the designer to the Hary legal entity | Template, awaiting legal review |
| 12.4 | 02/Brand_Identity_Design_Agreement | Design agreement (.docx): scope, deliverables (linked to the asset index), fees, revisions, IP | Template, awaiting legal review |
| 12.5 | 02/Designer_Service_Agreement | Ongoing designer services agreement (.docx) | Template, awaiting legal review |
| 12.6 | 02/Design_Handover_Agreement | Handover agreement (.docx): what is handed over, the file formats, the acceptance sign-off | Template, awaiting signature |
| 12.7 | 03/Primary_Font_Licence | **Real** SIL Open Font License 1.1 text for Instrument Sans, taken from the official font repository, plus a source and version note | Real |
| 12.8 | 03/Secondary_Font_Licence | Same for JetBrains Mono | Real |
| 12.9 | 03/Font_Usage_Records | Font usage record (.xlsx): font, licence, where it's used (logo outlined, web, Office, print), embedding allowed (yes, under OFL), date checked | Real |
| 12.10 | 04/Stock_Image_Licences, Illustration_Licences, Graphic_Asset_Licences, Third_Party_Asset_Permissions | One README per folder saying "None in use as of [date]" (true: the library has no stock, illustration or third-party graphics), plus a licence register template (.xlsx) to fill in when photography is commissioned | Real status plus template |
| 12.11 | 05/Trademark_Search | Trademark search brief (.docx): marks to search (the symbol, "hary", the lockup), suggested classes to confirm with an attorney, offices to search, and a results table left blank. States clearly that **no search has been carried out** | Template; real status |
| 12.12 | 05/Trademark_Application, Trademark_Registration | READMEs: "Not filed." Plus an application details checklist (.docx) | Real status plus template |
| 12.13 | 06/Commercial_Usage_Rights | Commercial usage rights statement (.docx): who may use the assets, for what, and the limits | Template, awaiting review |
| 12.14 | 06/Third_Party_Usage_Permissions | Permission request and grant form (.docx) for partners, press and suppliers | Template |
| 12.15 | 06/Brand_Asset_Usage_Policy | Brand asset usage policy (.docx): internal rules, approval route, prohibited uses (from the guidelines) | Draft, awaiting owner approval |
| 12.16 | 07/Legal_Documentation_Index | Legal documentation index: a printable page (Print → Save as PDF) listing every document with its status (Real / Template / Not started), owner and next action | Real |
| 12.17 | Studio | Add the eight editable legal templates (12.1–12.6, 12.13, 12.14) to the Documents tab | — |

**Needs from you before any template can be signed:** the legal entity name, registered number and address, the designer's or agency's details, and the jurisdiction.

---

## 13 Source files and working documents

**Goal:** match the requested structure without breaking the Brand Studio, which loads files from 13.

| Step | Action |
|---|---|
| 13.1 | Create the 8 requested folders. Move the files: logo geometry → 01; brand manual, visual-element guide, digital guide, print guide, social guide and formatting guide sources → 02 (as copies; the live versions stay in their sections); social generator → 03; print generator → 04; digital generator → 05; Word builder, document specs, PowerPoint decks → 06; mockup generator (from 10/07) → 07; header logo PNG and design references → 08 |
| 13.2 | Update every path that points at the old folders: the Brand Studio loader, the hub and the asset index. Then reload the studio and confirm all 190 items still open |
| 13.3 | 08_SHARED_RESOURCES: Font_References (font sources, links, licence pointers); Linked_Images (the master logo PNGs used by templates, as copies); Design_References (the Round 4 research list with links); Supporting_Assets (the icon sprite, symbol path, colour tokens) |
| 13.4 | README in 13 that is honest about formats: the editable sources are SVG (opens in Illustrator, Figma, Affinity and Inkscape), DOCX, PPTX and JS generators. **No AI, PSD, FIG or INDD files exist yet.** It explains how to create them (open the SVG and save in the native format) and where to store them |

---

## 14 Exports and final deliverables

**Goal:** approved files only. At the moment, only the logo is approved (A1 Grounded Circle). Everything else is v01, waiting for your approval.

| Step | Action |
|---|---|
| 14.1 | **Decision needed:** which items you approve now. My suggested default is the logo set only, with everything else left until you review it in the studio |
| 14.2 | 01_LOGO_EXPORTS: SVG and PNG already exist. Add PDF (vector) for the horizontal, stacked and symbol versions. **EPS:** can't be produced reliably here. The README explains how to export it from the SVG in Illustrator or Affinity |
| 14.3 | 02_DOCUMENT_EXPORTS: approved items only. DOCX and PPTX are copied from 11 and 07/09 and renamed `_FINAL`. PDF versions are made by printing to PDF from the guides |
| 14.4 | 03_SOCIAL_MEDIA_EXPORTS: approved PNG copies; JPG versions (quality 90) made from them. **MP4:** there are no video assets, so the README says so |
| 14.5 | 04_PRINT_EXPORTS: approved print PDFs (copied from 08 and 09); High_Resolution PNG at 300 dpi. **CMYK:** I can't convert to the printer's profile here. The README explains the PDF/X-4 conversion step for the designer or printer |
| 14.6 | 05_DIGITAL_EXPORTS: approved SVG and PNG, plus JPG and WEBP versions (WEBP only if the export tool supports it; if not, this is stated in the README) |
| 14.7 | 06_FINAL_HANDOVER: Approved_Asset_Collection (shortcut index to the files above); **Final_Asset_Index.xlsx** listing only `_FINAL` files; Project_Handover_Document (a printable page: what was delivered, where it is, what's still open, the signature block) |

---

## 15 Brand asset usage guides

**Goal:** turn the existing usage notes into the 14 guides requested, each a printable page (Print → Save as PDF) built on the guide layout already used in 05–08. Folder 15 will contain one file per guide.

| Step | Guide | Content source |
|---|---|---|
| 15.1 | How_To_Use_Logo_Files | Which file for which job; clear space; minimum size; don'ts |
| 15.2 | Logo_Background_Selection_Guide | The approved pairings and contrast ratios, photos, Slate rule |
| 15.3 | Social_Media_Template_Guide | Points to the full social guide in 06/07 plus a one-page summary and studio steps |
| 15.4 | Presentation_Template_Guide | PowerPoint theme, Google Slides import, slide rules |
| 15.5 | Document_Template_Guide | Opening, editing, saving and sending the Word templates; studio steps |
| 15.6 | SVG_vs_PNG_vs_PDF | What each format is for, with a decision table |
| 15.7 | Print_vs_Digital_Exports | RGB vs CMYK, resolution, bleed, file naming |
| 15.8 | Editable_File_Guide | Which files are editable, in which software, and which fonts to install |
| 15.9 | Print_Export_Instructions | Step by step: from the studio or SVG to a PDF/X-4 with bleed |
| 15.10 | Digital_Export_Instructions | Step by step: sizes, formats, compression, alt text |
| 15.11 | Image_Resolution_Guide | Pixel sizes per use; 300 dpi print rule; large format |
| 15.12 | Asset_Update_Procedure | Edit → v02 → review → approve → FINAL → archive old version → update index |
| 15.13 | Brand_Approval_Procedure | Who approves what, the approval record and turnaround |
| 15.14 | Brand_Maintenance_Checklist | A quarterly checklist: index accuracy, broken links, font licences, trademark status |
| 15.15 | Replace the current single usage-guide .md with a README that maps all 14 guides |

---

## 16 Archive and version history

**Goal:** match the requested structure and record every superseded item. Nothing is deleted.

| Step | Action |
|---|---|
| 16.1 | Rename to match the requested folders: 05_PREVIOUS_SOCIAL_MEDIA_TEMPLATES → 06_PREVIOUS_SOCIAL_MEDIA_TEMPLATES; 06_PREVIOUS_STATIONERY → 07_SUPERSEDED_PRINT_MATERIALS. Update the index paths |
| 16.2 | Create 03_OLD_BRAND_GUIDELINES, 04_SUPERSEDED_COLOUR_PALETTES, 05_OLD_TYPOGRAPHY_SYSTEMS, 08_OLD_DIGITAL_ASSETS and 09_PREVIOUS_EXPORTS, each with a README stating what (if anything) is in it. Example: the Round 1–3 sage colour and Round 4 alternative typefaces are recorded as superseded, with links to the identity documents where they appear |
| 16.3 | 01_PREVIOUS_LOGO_CONCEPTS: add a README listing Rounds 1–4 with links to the two identity documents at the project root |
| 16.4 | 10_VERSION_DOCUMENTATION: three real spreadsheets built from the project history. **Brand_Version_History.xlsx** (identity versions and decisions); **Asset_Revision_Log.xlsx** (every revision made so far, for example the symbol re-centring, the ad file renames and the offer-crop fix); **Superseded_Asset_Register.xlsx** (every archived file, what replaced it, the date and the reason). The current .md version history is replaced by these |

---

## Order of work

1. **16.1 and 13.1–13.2:** the structural moves, done first so later steps use the final paths. Then check the studio.
2. **12:** facts and real licences, then the labelled templates, the legal index and the studio entries.
3. **15:** the 14 guides.
4. **16.2–16.4:** the archive READMEs and the three registers.
5. **14:** after you confirm which items are approved.
6. **Final pass:** asset index, status register, hub links, studio count, and a check of each new page.

## Decisions I need from you

1. **Legal details:** the entity name, registered number, address and jurisdiction, or confirm that I should leave them as [placeholders].
2. **Designer details:** the designer or agency to name in the agreements, or leave as [placeholder].
3. **Approved items for 14:** the logo set only (default), or name the other items you approve now.
4. **Folder renames in 16 and moves in 13:** OK to proceed? They change file paths, and I'll update every reference.
