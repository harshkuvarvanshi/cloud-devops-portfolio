import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const resumePath = path.resolve(process.cwd(), 'assets', 'resume.pdf');

export const GET: APIRoute = async () => {
  const fileBuffer = await readFile(resumePath);
  return new Response(fileBuffer as unknown as BodyInit, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="resume.pdf"',
    },
  });
};
