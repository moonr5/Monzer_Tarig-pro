title: Document AI in practice: turning financial ledger scans into usable data
description: Monzer Tarig Abdalla on building an OCR-to-PDF system for financial ledger reports with Gemini vision and Flask.
date: 2026-12-16
---
Many businesses still run on paper. Financial ledgers are printed, signed, scanned and stored as images, which means the numbers inside them are locked away. I built an OCR-to-PDF system for financial ledger reports using Gemini vision and Flask, along with a suite of 10 OCR tools, to unlock that data.

## Why ledgers are hard
Ledgers are dense tables: dates, descriptions, debits, credits and running balances. Traditional OCR reads characters but often loses the structure, so columns get mixed up and a debit becomes a credit. In finance, that's worse than no data at all.

## The approach
- **Vision models for structure.** Gemini vision reads the page as a layout, not just text, which keeps rows and columns together.
- **A simple web service.** A Flask application handles upload, processing and output, so non-technical staff can use it.
- **Clean, searchable PDFs as output.** Teams keep the format they trust, but now it is searchable and its data can be extracted.
- **Specialised tools.** Instead of one tool for everything, a suite of 10 focused OCR tools handles different document types and steps.

## Lessons
**Accuracy beats coverage.** It's better to process fewer document types correctly than many types badly.

**Keep a human in the loop for money.** AI speeds up extraction; people still confirm the totals.

**Fit into existing workflows.** The best document AI is the one staff barely notice, because it slots into what they already do.

Document AI is one of the most practical uses of AI in enterprise operations today, and it connects directly to my ERP work: once the data is digital, it can flow into accounting and reporting automatically.
