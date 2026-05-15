import { TranslateClient, TranslateDocumentCommand } from '@aws-sdk/client-translate';

function createTranslateClient() {
	const regionName = process.env['AWS_S3_BUCKET_REGION'];
	const accessKeyId = process.env['AWS_ACCESS_KEY_ID'];
	const secretAccessKey = process.env['AWS_SECRET_ACCESS_KEY'];

	if (!accessKeyId || !secretAccessKey) {
		throw new Error('Some AWS configurations are missing');
	}

	return new TranslateClient({ region: regionName, credentials: { accessKeyId, secretAccessKey } });
}

export async function translateHTML(html: string, fromLocale: string, toLocale: string): Promise<string> {
	const client = createTranslateClient();

	const command = new TranslateDocumentCommand({
		Document: {
			Content: Buffer.from(html),
			ContentType: 'text/html'
		},
		SourceLanguageCode: fromLocale,
		TargetLanguageCode: toLocale
	});

	const result = await client.send(command);

	if (!result.TranslatedDocument?.Content) {
		throw new Error('Translation returned empty content');
	}

	return Buffer.from(result.TranslatedDocument.Content).toString('utf-8');
}
