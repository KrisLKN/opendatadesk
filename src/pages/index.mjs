import home from './home.mjs';
import csvViewer from './csv-viewer.mjs';
import excelViewer from './excel-viewer.mjs';
import largeCsv from './large-csv-viewer.mjs';
import excelToCsv from './excel-to-csv.mjs';
import csvCleaner from './csv-cleaner.mjs';
import pdfToExcel from './pdf-to-excel.mjs';
import templates from './templates.mjs';
import tools from './tools-index.mjs';
import workspace from './workspace.mjs';
import onboarding from './onboarding.mjs';

export const pages = [home, csvViewer, excelViewer, largeCsv, excelToCsv, csvCleaner, pdfToExcel, templates, tools, workspace, onboarding];
