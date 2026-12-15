import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import download from "downloadjs";
import imgUrlPNG from '@/assets/lock.png';
import type Password from '@/interfaces/password';

const MARGIN_BOTTOM = 50;
const LINE_HEIGHT = 20;

export function usePDFGenerator() {

    async function generatePDF(userName: string, passwords: Password[]): Promise<void> {
        const pdfDoc = await PDFDocument.create();
        pdfDoc.setProducer('Generator-Hash');

        const titleFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
        const monoFont = await pdfDoc.embedFont(StandardFonts.CourierOblique);

        let page = pdfDoc.addPage();
        const { height } = page.getSize();

        page.drawText('Generator Hash', {
            x: 50,
            y: height - 88,
            size: 22,
            font: titleFont,
            color: rgb(0, 0.53, 0.71),
        });

        try {
            const pngImageBytes = await fetch(imgUrlPNG).then((res) => res.arrayBuffer());
            const pngImage = await pdfDoc.embedPng(pngImageBytes);
            const pngDims = pngImage.scale(0.40);
            page.drawImage(pngImage, {
                x: 195,
                y: height - 100,
                width: pngDims.width,
                height: pngDims.height,
            });
        } catch (e) {
            console.error("Error loading PDF image assets", e);
        }

        if (userName) {
            page.drawText('Name: ' + userName, {
                x: 25,
                y: height - 132,
                size: 16,
                font: titleFont,
                color: rgb(0, 0, 0),
            });
        }

        let y = height - 180;

        passwords.forEach((password) => {
            if (y < MARGIN_BOTTOM) {
                page = pdfDoc.addPage();
                y = page.getSize().height - MARGIN_BOTTOM;
            }

            page.drawText(`${password.context} || ${password.hash} || ${password.date}`, {
                x: 10,
                y,
                size: 10,
                font: monoFont,
                color: rgb(0, 0, 0),
            });
            y -= LINE_HEIGHT;
        });

        const pdfBytes = await pdfDoc.save();
        download(pdfBytes, "generator-hashes.pdf", "application/pdf");
    }

    return {
        generatePDF
    }
}
