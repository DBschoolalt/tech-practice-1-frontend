import { Item } from './item'

export interface Customer {
	id: number;
	cart: Item[];
}