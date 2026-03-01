"use strict";

module.exports = {
	name: "math",

	actions: {
		add(ctx) {
			const { a, b } = ctx.params;
			return Number(a) + Number(b);
		},
	},
};
