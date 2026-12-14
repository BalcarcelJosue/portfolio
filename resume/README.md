# Résumé

Source for `public/resume.pdf` (Jake's Resume layout).

Rebuild after editing `resume.tex` (needs `brew install tectonic`), from the project folder:

    tectonic -X compile resume/resume.tex --outdir public

Then check it is still one page: `pdfinfo public/resume.pdf | grep Pages`.
