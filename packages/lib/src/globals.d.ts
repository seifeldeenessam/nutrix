declare global {
	namespace globalThis {
		interface RequestInit {
			next?: { revalidate?: number | false; tags?: string[] } | undefined;
		}
	}

	namespace NodeJS {
		interface ProcessEnv {
			NODE_ENV?: 'development' | 'production' | 'staging';
			BASE_URL?: string;
			PORT?: number;
			DATABASE_URL?: string;
			COOKIE_SECRET?: string;
			JWT_SECRET?: string;
			TWILIO_ACCOUNT_SID?: string;
			TWILIO_CONTENT_SID?: string;
			TWILIO_AUTH_TOKEN?: string;
			RESEND_API_KEY?: string;
		}
	}
}
