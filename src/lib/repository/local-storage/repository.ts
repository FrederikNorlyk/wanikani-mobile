import Log from '#lib/util/log.ts';

export abstract class Repository {
	// oxlint-disable-next-line typescript/no-unnecessary-type-parameters
	protected static read<T>(key: string): T | undefined {
		const raw = localStorage.getItem(key);

		if (!raw) {
			return undefined;
		}

		let parsed;
		try {
			parsed = JSON.parse(raw);
		} catch (e) {
			Log.error(e);
			return undefined;
		}

		if (!parsed) {
			return undefined;
		}

		return parsed;
	}

	protected static write(key: string, value: object) {
		localStorage.setItem(key, JSON.stringify(value));
	}
}
