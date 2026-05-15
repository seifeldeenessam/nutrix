import { Resend } from 'resend';

export async function sendEmail({ from = 'info@noot.ae', to, subject, content }: { from?: string; to: string; subject: string; content: string }) {
	if (process.env['NODE_ENV'] === 'development') {
		return Promise.resolve();
	}

	const API_KEY = process.env['RESEND_API_KEY'];

	if (!API_KEY) {
		throw new Error('RESEND_API_KEY is not set');
	}

	const resend = new Resend();

	return await resend.emails.send({ from, to, subject: subject, html: content });
}
