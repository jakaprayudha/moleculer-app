"use strict";

module.exports = {
	name: "orders",

	actions: {
		async create(ctx) {
			const { userId, productId } = ctx.params;

			const user = await ctx.call("users.get", { id: userId });
			const product = await ctx.call("products.get", { id: productId });

			return {
				orderId: Date.now(),
				user,
				product,
				total: product.price,
			};
		},
	},
};
