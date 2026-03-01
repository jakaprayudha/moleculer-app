"use strict";

module.exports = {
	name: "users",

	actions: {
		list() {
			return [
				{ id: 1, name: "Zack" },
				{ id: 2, name: "John" },
			];
		},

		get(ctx) {
			const id = Number(ctx.params.id);

			const users = [
				{ id: 1, name: "Zack" },
				{ id: 2, name: "John" },
			];

			return users.find((u) => u.id === id);
		},
	},
};
