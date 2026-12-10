import { AAICStyle } from './style_aaic.js';
import { AJTDDStyle } from './style_ajtdd.js';
import { DSStyle } from './style_ds.js';
const AAIC = new AAICStyle;
const AJTDD = new AJTDDStyle;
const DS = new DSStyle;
const styles = [AAIC, AJTDD, DS];
var currentStyle;
const styleDropdown = document.getElementById("style");
// If styleDropdown is not null (which it won't be), add an
// event listener to load a style whenever it is selected from
// styleDropdown
if (styleDropdown) {
    styleDropdown.addEventListener("change", () => {
        for (var i = 0; i < styles.length; i++) {
            styles[i].unload();
        }
        var selectedValue = styleDropdown.value;
        switch (selectedValue) {
            case "AAIC":
                currentStyle = AAIC;
                AAIC.load();
                break;
            case "AJTDD":
                currentStyle = AJTDD;
                AJTDD.load();
                break;
            case "DS":
                currentStyle = DS;
                DS.load();
                break;
        }
    });
}
window.StyleListener = {
    updateDropdowns: function (options) {
        currentStyle.updateDropdown('#leftDropdown', options);
        currentStyle.updateDropdown('#rightDropdown', options);
    },
    changeLayout: function (type) {
        currentStyle.changeLayout(type);
    },
    rendererUpdate: function (updateText) {
        currentStyle.logCode.innerHTML = updateText;
    },
    getCurrentStyleId: function () {
        return currentStyle.styleId;
    }
};
//# sourceMappingURL=selector.js.map