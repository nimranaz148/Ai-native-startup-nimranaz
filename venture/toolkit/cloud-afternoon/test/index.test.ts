import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("/hello responds using the configured Worker binding", async () => {
	const response = await exports.default.fetch("https://example.com/hello");
	expect(response.status).toBe(200);
	expect(await response.text()).toBe("Hello World!");
});

it("keeps each company's counter apart", async () => {
	const get = async (path: string) =>
		(await (await exports.default.fetch(`https://example.com${path}`)).json()) as {
			company: string;
			count: number;
		};

	expect((await get("/count/acme-test")).count).toBe(1);
	expect((await get("/count/acme-test")).count).toBe(2);
	expect((await get("/count/beta-test")).count).toBe(1);
	expect((await get("/count/acme-test")).count).toBe(3);
});

it("refuses a company name that is not plain letters, digits, - or _", async () => {
	const response = await exports.default.fetch("https://example.com/count/..%2Fx");
	expect(response.status).toBe(400);
});
