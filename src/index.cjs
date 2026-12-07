'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	geocodeAddress: { path: "/rest/location", method: "POST" },
};

/** 주소 좌표 변환 */
function geocodeAddress(input, options) {
	return request(OPS.geocodeAddress, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		geocodeAddress: bind(geocodeAddress),
	};
}

module.exports = geocodeAddress;
module.exports.default = geocodeAddress;
Object.assign(module.exports, { geocodeAddress, createClient, ApickError });
