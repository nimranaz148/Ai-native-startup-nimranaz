// Code assertion: the category must be exactly the founder's expected one.
module.exports = (output, context) => {
	const found = /^\W*Category\W*:\s*(.+?)\s*$/im.exec(output)?.[1]?.replace(/[*_`.]+$/g, "").replace(/^[*_`]+/, "") ?? "";
	const expected = context.vars.expected;
	const pass = found.toLowerCase() === expected.toLowerCase();
	return { pass, score: pass ? 1 : 0, reason: `category "${found || "(none)"}", expected "${expected}"` };
};
