export interface JwtToken {
	payload: {
		id: string;
		email: string;
		verified: boolean;
		hostname?: string;
	};
	iat: number;
	exp: number;
}

export interface Session {
	access: string;
	refresh: string;
	next: string;
	user: JwtToken['payload'];
	profile: {
		firstName: string;
		lastName: string;
		avatar: string | null;
	};
}
