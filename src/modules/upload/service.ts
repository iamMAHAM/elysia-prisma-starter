export abstract class UploadService {
	static async uploadImage(file: File) {
		const buffer = await file.arrayBuffer().then((buf) => Buffer.from(buf));

		// write file in uploads folder on root of project
		const filePath = `uploads/${Date.now()}-${file.name}`;
		await Bun.write(filePath, buffer);

		return filePath;
	}

	static async deleteImage(filePath: string) {
		console.log('Deleting file at path:', filePath);
	}
}
