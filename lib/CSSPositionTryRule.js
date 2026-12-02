//.CommonJS
var CSSOM = {
	CSSRule: require("./CSSRule").CSSRule
};
var styleDeclarationProvider = require("./styleDeclarationProvider");
Object.defineProperty(CSSOM, "CSSStyleDeclaration", {
	enumerable: true,
	configurable: true,
	get: styleDeclarationProvider.getCSSStyleDeclaration
});
///CommonJS


/**
 * @constructor
 * @see https://drafts.csswg.org/css-anchor-position-1/#om-position-try
 */
CSSOM.CSSPositionTryRule = function CSSPositionTryRule() {
	CSSOM.CSSRule.call(this);
	this.__name = "";
	this.__style = new CSSOM.CSSStyleDeclaration();
	this.__style.parentRule = this;
};

CSSOM.CSSPositionTryRule.prototype = Object.create(CSSOM.CSSRule.prototype);
CSSOM.CSSPositionTryRule.prototype.constructor = CSSOM.CSSPositionTryRule;

Object.setPrototypeOf(CSSOM.CSSPositionTryRule, CSSOM.CSSRule);

Object.defineProperty(CSSOM.CSSPositionTryRule.prototype, "type", {
	value: 0,
	writable: false
});

Object.defineProperty(CSSOM.CSSPositionTryRule.prototype, "name", {
	get: function() {
		return this.__name;
	}
});

Object.defineProperty(CSSOM.CSSPositionTryRule.prototype, "style", {
	get: function() {
		return this.__style;
	},
	set: function(value) {
		if (typeof value === "string") {
			this.__style.cssText = value;
		} else {
			this.__style = value;
		}
	}
});

Object.defineProperty(CSSOM.CSSPositionTryRule.prototype, "cssText", {
	get: function() {
		return "@position-try " + this.name + " {" + (this.style.cssText ? " " + this.style.cssText : "") + " }";
	}
});


//.CommonJS
exports.CSSPositionTryRule = CSSOM.CSSPositionTryRule;
///CommonJS
