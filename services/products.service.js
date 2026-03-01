"use strict";

module.exports = {
	name: "products",

	actions: {
		list() {
			return [
				{ id: 1, name: "Laptop", price: 1000 },
				{ id: 2, name: "Mouse", price: 50 },
			];
		},

		get(ctx) {
			const id = Number(ctx.params.id);

			const products = [
				{ id: 1, name: "Laptop", price: 1000 },
				{ id: 2, name: "Mouse", price: 50 },
			];

			return products.find((p) => p.id === id);
		},
	},
};
