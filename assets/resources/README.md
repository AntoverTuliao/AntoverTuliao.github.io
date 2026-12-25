# ARCH Lab — Measures & Syntax Drop-In Folder

Place your downloadable psychometric instruments (`.pdf`, `.docx`) and analytical syntax files (`.R`, `.inp`, `.sps`, `.zip`) in this folder.

Then open `data/research.json` → `"measuresAndSyntax"` → `"items"`, and add the file path to `"fileUrl"`, for example:

```json
"fileUrl": "assets/resources/SSUS_Scale_and_Scoring.pdf"
```

The website will automatically switch the button from **"Request File"** to **"Download File"** in both the **Research** and **Teaching** tabs.
