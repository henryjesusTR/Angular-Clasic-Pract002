export default interface ProductModel {
	id: number;
	name: string;
	category: string;
	price: number;
	discount?: number | null;
	description: string;
}
