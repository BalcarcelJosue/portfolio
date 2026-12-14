# Résumé

Source for `public/resume.pdf` (Jake's Resume layout).

Rebuild after editing `resume.tex` (needs `brew install tectonic`):

    tectonic -X compile resume/resume.tex --outdir public && mv public/resume.pdf public/resume.pdf

Check it is still one page: `pdfinfo public/resume.pdf | grep Pages`.
