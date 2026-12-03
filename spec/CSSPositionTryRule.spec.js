describe('CSSOM', function() {
    describe('CSSPositionTryRule', function() {

        given('@position-try --below {\n  top: anchor(bottom);\n  left: anchor(left);\n}', function(cssText) {
            var sheet = new CSSOM.CSSStyleSheet
            sheet.replaceSync(cssText);
            expect(sheet.cssRules.length).toBe(1);
            var rule = sheet.cssRules[0];

            expect(rule.name).toBe('--below');
            expect(rule.type).toBe(0);
            expect(rule.style.getPropertyValue('top')).toBe('anchor(bottom)');
            expect(rule.style.getPropertyValue('left')).toBe('anchor(left)');
            expect(rule.style.parentRule).toBe(rule);
            // Removes line breaks
            expect(rule.cssText).toBe('@position-try --below { top: anchor(bottom); left: anchor(left); }');
        });

        given('@position-try --below { top: anchor(bottom); }', function(cssText) {
            var parseErrors = [];
            CSSOM.parse(cssText, undefined, function(error) {
                parseErrors.push(error);
            });
            // A valid rule reports no parse error
            expect(parseErrors.length).toBe(0);
        });

        given('@position-try --a{top:anchor(bottom)}@position-try --b{left:anchor(right)}', function(cssText) {
            var sheet = new CSSOM.CSSStyleSheet
            sheet.replaceSync(cssText);
            // Minified rules with no whitespace between them
            expect(sheet.cssRules.length).toBe(2);
            expect(sheet.cssRules[0].name).toBe('--a');
            expect(sheet.cssRules[1].name).toBe('--b');
            expect(sheet.cssRules[1].style.getPropertyValue('left')).toBe('anchor(right)');
        });

        describe('invalid @position-try rules', function() {
            given('@position-try { top: anchor(bottom); }', function(cssText) {
                var sheet = new CSSOM.CSSStyleSheet
                sheet.replaceSync(cssText);
                // Should not be added because the name is missing
                expect(sheet.cssRules.length).toBe(0);
            });

            given('@position-try below { top: anchor(bottom); }', function(cssText) {
                var sheet = new CSSOM.CSSStyleSheet
                sheet.replaceSync(cssText);
                // Should not be added because the name is not a <dashed-ident>
                expect(sheet.cssRules.length).toBe(0);
            });
        });
    });
});
